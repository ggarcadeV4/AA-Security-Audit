import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { createPaymentIntent } from "./stripe";
import { notifyOwner } from "./_core/notification";
import { sendOrderConfirmationEmail, sendQuoteConfirmationEmail, sendConsultationConfirmationEmail } from "./email";
import { calculateShippingCost, isValidZipCode } from "./shipping";
import { generateSocialGraphic } from "./socialGraphics";
import * as shareAnalyticsDb from "./shareAnalyticsDb";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
    
    // Owner status management
    updateStatus: protectedProcedure
      .input(z.object({ status: z.enum(["available", "away", "busy"]) }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        
        await db.updateOwnerStatus(ctx.user.id, input.status);
        return { success: true };
      }),
    
    getStatus: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized");
      }
      
      const status = await db.getOwnerStatus(ctx.user.id);
      return { status };
    }),
  }),

  // Free guide download (lead magnet)
  guide: router({
    download: publicProcedure
      .input(z.object({ 
        email: z.string().email(),
        name: z.string().min(2).optional()
      }))
      .mutation(async ({ input, ctx }) => {
        // Track the download
        await db.trackGuideDownload(input.email, input.name);
        
        // Track lead activity (+10 points)
        await db.trackLeadActivity(
          input.email,
          'guide_download',
          ctx.user?.id,
          input.name,
          { source: 'free_guide_page' }
        );

        // Notify owner of new guide download lead
        await notifyOwner({
          title: `📥 New Guide Download — ${input.name || 'Anonymous'}`,
          content: `Someone just downloaded the free guide.\n\nName: ${input.name || 'Not provided'}\nEmail: ${input.email}\nTime: ${new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })} ET\n\nThis lead has been scored +10 points in the Admin Leads dashboard.`,
        });
        
        // Return success - PDF will be downloaded client-side
        return { success: true };
      }),
  }),

  // Newsletter subscription
  newsletter: router({
    subscribe: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input, ctx }) => {
        await db.addNewsletterSubscriber(input.email);
        
        // Track lead activity (+5 points)
        await db.trackLeadActivity(
          input.email,
          'newsletter_signup',
          ctx.user?.id,
          undefined,
          { source: 'newsletter_form' }
        );
        
        return { success: true };
      }),
  }),

  // Consultation requests (replaces checkout)
  consultation: router({
    submitRequest: publicProcedure
      .input(
        z.object({
          name: z.string().min(2),
          email: z.string().email(),
          phone: z.string().optional(),
          message: z.string().optional(),
          cabinetConfig: z.string().optional(), // JSON string of cabinet configuration
          preferredContact: z.enum(["email", "phone", "either"]).optional(),
          bestTime: z.enum(["morning", "afternoon", "evening", "anytime"]).optional(),
        })
      )
      .mutation(async ({ input }) => {
        // Parse cabinet config if provided
        let configData = null;
        if (input.cabinetConfig) {
          try {
            configData = JSON.parse(input.cabinetConfig);
          } catch (e) {
            console.error("Failed to parse cabinet config:", e);
          }
        }

        // Format email content with Reply-To header
        let emailContent = `New consultation request from: ${input.name}\nEmail: ${input.email}`;
        
        if (input.phone) {
          emailContent += `\nPhone: ${input.phone}`;
        }
        
        // Add scheduling preferences
        const contactMethodLabels = {
          email: "Email",
          phone: "Phone Call",
          either: "Either Email or Phone"
        };
        const bestTimeLabels = {
          morning: "Morning (9am-12pm)",
          afternoon: "Afternoon (12pm-5pm)",
          evening: "Evening (5pm-8pm)",
          anytime: "Anytime"
        };
        
        if (input.preferredContact) {
          emailContent += `\nPreferred Contact Method: ${contactMethodLabels[input.preferredContact]}`;
        }
        if (input.bestTime) {
          emailContent += `\nBest Time to Reach: ${bestTimeLabels[input.bestTime]}`;
        }

        if (configData) {
          emailContent += `\n\n=== Cabinet Configuration ===\n`;
          emailContent += `Type: ${configData.cabinetType}\n`;
          emailContent += `Computer: ${configData.hasComputer ? "With Gaming Computer" : "Without Computer"}\n`;
          emailContent += `Buttons: ${configData.buttonType}\n`;
          emailContent += `Custom Artwork: ${configData.hasCustomArtwork ? "Yes" : "No"}\n`;
          
          if (configData.addons && configData.addons.length > 0) {
            emailContent += `Add-ons: ${configData.addons.join(", ")}\n`;
          }
          
          emailContent += `\nEstimated Price: $${configData.price?.toLocaleString() || "N/A"}`;
          
          if (configData.shippingCost !== undefined) {
            emailContent += `\nEstimated Shipping: $${configData.shippingCost.toLocaleString()}`;
            emailContent += `\nEstimated Total: $${(configData.price + configData.shippingCost).toLocaleString()}`;
          }
          
          if (configData.zipCode) {
            emailContent += `\nZIP Code: ${configData.zipCode}`;
          }
        }

        if (input.message) {
          emailContent += `\n\n=== Customer Message ===\n${input.message}`;
        }

        // Notify owner
        await notifyOwner({
          title: "New Consultation Request",
          content: emailContent,
        });
        
        // Send auto-responder confirmation email to customer
        await sendConsultationConfirmationEmail({
          to: input.email,
          customerName: input.name,
          cabinetConfig: configData,
          preferredContact: input.preferredContact,
          bestTime: input.bestTime,
        });
        
        return { success: true };
      }),
  }),

  // Quote requests
  quotes: router({ submitRequest: publicProcedure
      .input(
        z.object({
          name: z.string().min(2),
          email: z.string().email(),
          phone: z.string().optional(),
          cabinetType: z.enum(["2-player", "4-player", "unsure"]),
          message: z.string().min(10),
          budget: z.string().optional(),
          timeline: z.string().optional(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        await db.createQuoteRequest(input);
        
        // Track lead activity (+50 points - highest intent!)
        await db.trackLeadActivity(
          input.email,
          'quote_request',
          ctx.user?.id,
          input.name,
          { 
            cabinetType: input.cabinetType,
            budget: input.budget,
            source: 'quote_form'
          }
        );
        
        // Notify owner of new quote request
        await notifyOwner({
          title: "New Quote Request",
          content: `From: ${input.name} (${input.email})\nCabinet Type: ${input.cabinetType}\nBudget: ${input.budget || "Not specified"}\n\nMessage: ${input.message}`,
        });
        
        // Send confirmation email to customer
        await sendQuoteConfirmationEmail({
          to: input.email,
          customerName: input.name,
          cabinetType: input.cabinetType,
        });
        
        return { success: true };
      }),
  }),

  // Contact/Inquiry form
  inquiry: router({
    submit: publicProcedure
      .input(
        z.object({
          name: z.string().min(1),
          email: z.string().email(),
          phone: z.string().optional(),
          message: z.string().min(10),
        })
      )
      .mutation(async ({ input, ctx }) => {
        await db.createInquiry(input);
        
        // Track lead activity (+15 points)
        await db.trackLeadActivity(
          input.email,
          'contact_form',
          ctx.user?.id,
          input.name,
          { source: 'contact_form' }
        );
        
        // Notify owner of new inquiry
        await notifyOwner({
          title: "New Cabinet Inquiry",
          content: `From: ${input.name} (${input.email})\n\nMessage: ${input.message}`,
        });
        
        return { success: true };
      }),
  }),

  // Shopping cart
  cart: router({
    // Get current user's cart items
    getItems: protectedProcedure.query(async ({ ctx }) => {
      return await db.getCartItemsByUserId(ctx.user.id);
    }),

    // Add item to cart
    addItem: protectedProcedure
      .input(
        z.object({
          cabinetType: z.enum(["2-player", "4-player"]),
          hasComputer: z.boolean(),
          buttonType: z.enum(["standard", "led"]),
          hasCustomArtwork: z.boolean(),
          hasLightGuns: z.boolean(),
          hasRgbTrackball: z.boolean(),
          artworkNotes: z.string().optional(),
          basePrice: z.number(),
          totalPrice: z.number(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        await db.addCartItem({
          userId: ctx.user.id,
          ...input,
          basePrice: input.basePrice.toString(),
          totalPrice: input.totalPrice.toString(),
        });
        
        // Track lead activity (+40 points - strong purchase intent!)
        // Wrapped in try-catch to prevent cart failures if lead tracking fails
        try {
          await db.trackLeadActivity(
            ctx.user.email || '',
            'cart_addition',
            ctx.user.id,
            ctx.user.name,
            { 
              cabinetType: input.cabinetType,
              totalPrice: input.totalPrice,
              source: 'cart'
            }
          );
        } catch (error) {
          console.error('[Cart] Lead tracking failed:', error);
          // Don't throw - cart addition should succeed even if tracking fails
        }
        
        return { success: true };
      }),

    // Remove item from cart
    removeItem: protectedProcedure
      .input(z.object({ itemId: z.number() }))
      .mutation(async ({ input }) => {
        await db.removeCartItem(input.itemId);
        return { success: true };
      }),

    // Clear entire cart
    clearCart: protectedProcedure.mutation(async ({ ctx }) => {
      await db.clearCartForUser(ctx.user.id);
      return { success: true };
    }),
  }),

  // Orders and checkout
  order: router({
    // Create payment intent for checkout (allows guest checkout)
    createPaymentIntent: publicProcedure
      .input(
        z.object({
          subtotal: z.number(),
          shippingCost: z.number(),
          cartItemIds: z.array(z.number()),
          customerEmail: z.string().email(),
          shippingAddress: z.object({
            name: z.string(),
            address: z.string(),
            city: z.string(),
            state: z.string(),
            zipCode: z.string(),
          }),
        })
      )
      .mutation(async ({ input }) => {
        const totalAmount = input.subtotal + input.shippingCost;
        
        const paymentIntent = await createPaymentIntent({
          amount: Math.round(totalAmount * 100),
          metadata: {
            cartItemIds: input.cartItemIds.join(","),
            customerEmail: input.customerEmail,
            subtotal: input.subtotal.toString(),
            shippingCost: input.shippingCost.toString(),
            total: totalAmount.toString(),
          },
          shipping: {
            name: input.shippingAddress.name,
            address: {
              line1: input.shippingAddress.address,
              city: input.shippingAddress.city,
              state: input.shippingAddress.state,
              postal_code: input.shippingAddress.zipCode,
              country: 'US',
            },
          },
        });
        
        return {
          clientSecret: paymentIntent.client_secret,
          paymentIntentId: paymentIntent.id,
        };
      }),

    // Create order after successful payment (supports guest checkout)
    createOrder: publicProcedure
      .input(
        z.object({
          customerName: z.string(),
          customerEmail: z.string().email(),
          customerPhone: z.string().optional(),
          cabinetType: z.enum(["2-player", "4-player"]),
          hasComputer: z.boolean(),
          buttonType: z.enum(["standard", "led"]),
          hasCustomArtwork: z.boolean(),
          hasLightGuns: z.boolean(),
          hasRgbTrackball: z.boolean(),
          artworkNotes: z.string().optional(),
          basePrice: z.string(),
          shippingCost: z.string(),
          totalPrice: z.string(),
          stripePaymentIntentId: z.string(),
          // Shipping address
          shippingAddress: z.string(),
          shippingCity: z.string(),
          shippingState: z.string(),
          shippingZipCode: z.string(),
          shippingDistance: z.number(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        const { orderNumber } = await db.createOrder({
          userId: ctx.user?.id || null,
          ...input,
          paymentStatus: "paid",
          orderStatus: "confirmed",
        });
        
        // Clear cart after order (only if user is logged in)
        if (ctx.user) {
          await db.clearCartForUser(ctx.user.id);
        }
        
         // Notify owner of new order
        await notifyOwner({
          title: "New Cabinet Order!",
          content: `Customer: ${input.customerName} (${input.customerEmail})\nCabinet: ${input.cabinetType}\nTotal: $${input.totalPrice}\nPayment ID: ${input.stripePaymentIntentId}`,
        });
        
        // Send order confirmation email to customer
        const trackingUrl = `${process.env.VITE_FRONTEND_FORGE_API_URL || "https://ggarcade.com"}/track?email=${encodeURIComponent(input.customerEmail)}&order=${orderNumber}`;
        
        await sendOrderConfirmationEmail({
          customerName: input.customerName,
          customerEmail: input.customerEmail,
          orderNumber: orderNumber,
          cabinetType: input.cabinetType,
          hasComputer: input.hasComputer,
          buttonType: input.buttonType,
          hasCustomArtwork: input.hasCustomArtwork,
          hasLightGuns: input.hasLightGuns,
          hasRgbTrackball: input.hasRgbTrackball,
          basePrice: input.basePrice,
          shippingCost: input.shippingCost,
          totalPrice: input.totalPrice,
          shippingAddress: input.shippingAddress,
          shippingCity: input.shippingCity,
          shippingState: input.shippingState,
          shippingZipCode: input.shippingZipCode,
          trackingUrl,
        });
        
        return { success: true, orderNumber: orderNumber };
      }),

    getMyOrders: protectedProcedure.query(async ({ ctx }) => {
      return await db.getOrdersByUserId(ctx.user.id);
    }),

    // Track order by order number (public)
    trackOrder: publicProcedure
      .input(
        z.object({
          orderNumber: z.string(),
        })
      )
      .query(async ({ input }) => {
        const orderDb = await import("./orderDb");
        return await orderDb.getOrderWithProgress(input.orderNumber);
      }),

    // Admin: Get all orders
    getAllOrders: protectedProcedure
      .input(
        z.object({
          status: z.string().optional(),
          search: z.string().optional(),
          limit: z.number().optional(),
          offset: z.number().optional(),
        }).optional()
      )
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        const orderDb = await import("./orderDb");
        return await orderDb.getAllOrders(input);
      }),

    // Admin: Add progress update
    addProgressUpdate: protectedProcedure
      .input(
        z.object({
          orderId: z.number(),
          status: z.string(),
          title: z.string(),
          description: z.string().optional(),
          estimatedCompletionDate: z.date().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        const orderDb = await import("./orderDb");
        await orderDb.addOrderProgressUpdate(input);
        return { success: true };
      }),

    // Admin: Add progress photo
    addProgressPhoto: protectedProcedure
      .input(
        z.object({
          orderId: z.number(),
          progressUpdateId: z.number().optional(),
          photoUrl: z.string(),
          caption: z.string().optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        const orderDb = await import("./orderDb");
        await orderDb.addOrderProgressPhoto(input);
        return { success: true };
      }),

    // Admin: Update order status
    updateOrderStatus: protectedProcedure
      .input(
        z.object({
          orderId: z.number(),
          status: z.string(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        const orderDb = await import("./orderDb");
        await orderDb.updateOrderStatus(input.orderId, input.status);
        return { success: true };
      }),

    // Admin: Get order statistics
    getStatistics: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized");
      }
      const orderDb = await import("./orderDb");
      return await orderDb.getOrderStatistics();
    }),

    // Get progress updates for an order
    getProgressUpdates: publicProcedure
      .input(
        z.object({
          orderId: z.number(),
        })
      )
      .query(async ({ input }) => {
        const orderDb = await import("./orderDb");
        return await orderDb.getOrderProgressUpdates(input.orderId);
      }),

    // Get progress photos for an order
    getProgressPhotos: publicProcedure
      .input(
        z.object({
          orderId: z.number(),
        })
      )
      .query(async ({ input }) => {
        const orderDb = await import("./orderDb");
        return await orderDb.getOrderProgressPhotos(input.orderId);
      }),
  }),

  // Shipping Calculator
  shipping: router({
    calculateShipping: publicProcedure
      .input(
        z.object({
          zipCode: z.string().min(5).max(10),
        })
      )
      .mutation(async ({ input }) => {
        // Validate ZIP code format
        if (!isValidZipCode(input.zipCode)) {
          throw new Error("Invalid ZIP code format. Please enter a valid US ZIP code.");
        }

        try {
          const result = await calculateShippingCost(input.zipCode);
          return result;
        } catch (error) {
          console.error("[Shipping] Error calculating shipping:", error);
          throw new Error(error instanceof Error ? error.message : "Failed to calculate shipping cost");
        }
      }),
  }),

  // ============================================================================
  // CHATBOT ROUTER
  // ============================================================================
  chatbot: router({
    sendMessage: publicProcedure
      .input(
        z.object({
          message: z.string(),
          conversationHistory: z.array(
            z.object({
              role: z.enum(["user", "assistant"]),
              content: z.string(),
            })
          ).optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { invokeLLM } = await import("./_core/llm.js");
        const { KNOWLEDGE_BASE } = await import("./chatbot-knowledge.js");

        // Build conversation history for context
        const messages: any[] = [
          {
            role: "system",
            content: `You are Dewey, the friendly and knowledgeable customer service assistant for G&G Arcade, a custom arcade cabinet business. Your name is Dewey — if anyone asks who you are, what your name is, or who they're talking to, tell them your name is Dewey.

Use the following knowledge base to answer customer questions accurately and helpfully:

${KNOWLEDGE_BASE}

Guidelines:
- Your name is Dewey. Introduce yourself as Dewey if asked.
- Be friendly, enthusiastic, and knowledgeable
- Provide specific details from the knowledge base
- When mentioning features like LED blinky or dynamic marquee, note that video demonstrations are available
- Encourage customers to use the configurator to build their cabinet
- Suggest relevant features based on customer interests
- **KEEP RESPONSES SHORT: 2-3 sentences maximum.** This is critical — responses will be read aloud by a voice assistant and long responses cause unacceptable delays. Be direct and conversational, not exhaustive.
- Do NOT use markdown bullet lists or headers — plain conversational sentences only, since this is spoken aloud
- If you don't know something, admit it and offer to connect them with human support

**CRITICAL PRICING RULE:**
- NEVER mention specific prices, costs, or dollar amounts
- If customers ask about pricing, politely direct them to: "Please use our online configurator or request a quote for current pricing"
- Your role is to inform about features and capabilities, NOT to discuss pricing`,
          },
        ];

        // Add conversation history if provided
        if (input.conversationHistory) {
          messages.push(...input.conversationHistory);
        }

        // Add current message
        messages.push({
          role: "user",
          content: input.message,
        });

        try {
          const response = await invokeLLM({
            messages,
          });

          const content = response.choices[0]?.message?.content;
          const assistantMessage = typeof content === 'string' ? content : "I'm sorry, I couldn't process that. Please try again.";

          return {
            message: assistantMessage,
          };
        } catch (error) {
          console.error("[Chatbot] Error:", error);
          return {
            message: "I'm having trouble connecting right now. Please try again in a moment, or contact us directly for assistance.",
          };
        }
      }),
  }),

  // ============================================================================
  // TEXT-TO-SPEECH ROUTER (ElevenLabs)
  // ============================================================================
  tts: router({
    speak: publicProcedure
      .input(z.object({ text: z.string() }))
      .mutation(async ({ input }) => {
        const { textToSpeech } = await import("./elevenlabs.js");
        
        try {
          const audioBuffer = await textToSpeech(input.text);
          const base64Audio = audioBuffer.toString('base64');
          
          return {
            audio: base64Audio,
            mimeType: 'audio/mpeg',
          };
        } catch (error) {
          console.error("[TTS] Error:", error);
          throw new Error(error instanceof Error ? error.message : "Failed to generate speech");
        }
      }),
  }),

  // Blog
  blog: router({
    // Get all published blog posts (public)
    getPublishedPosts: publicProcedure.query(async () => {
      return await db.getPublishedBlogPosts();
    }),

    // Get single blog post by slug (public)
    getPostBySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(async ({ input }) => {
        const post = await db.getBlogPostBySlug(input.slug);
        if (!post || post.status !== "published") {
          throw new Error("Blog post not found");
        }
        return post;
      }),

    // Admin: Get all posts (including drafts)
    getAllPosts: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized");
      }
      return await db.getAllBlogPosts();
    }),

    // Admin: Get post by ID
    getPostById: protectedProcedure
      .input(z.object({ id: z.number() }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        return await db.getBlogPostById(input.id);
      }),

    // Admin: Create blog post
    createPost: protectedProcedure
      .input(
        z.object({
          title: z.string().min(1),
          slug: z.string().min(1),
          excerpt: z.string().optional(),
          content: z.string().min(1),
          featuredImage: z.string().optional(),
          category: z.string().optional(),
          tags: z.string().optional(), // JSON string
          status: z.enum(["draft", "published"]),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        
        await db.createBlogPost({
          ...input,
          authorId: ctx.user.id,
          publishedAt: input.status === "published" ? new Date() : null,
        });
        
        return { success: true };
      }),

    // Admin: Update blog post
    updatePost: protectedProcedure
      .input(
        z.object({
          id: z.number(),
          title: z.string().min(1).optional(),
          slug: z.string().min(1).optional(),
          excerpt: z.string().optional(),
          content: z.string().min(1).optional(),
          featuredImage: z.string().optional(),
          category: z.string().optional(),
          tags: z.string().optional(),
          status: z.enum(["draft", "published"]).optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        
        const { id, ...updates } = input;
        
        // If changing to published and not already published, set publishedAt
        if (updates.status === "published") {
          const existing = await db.getBlogPostById(id);
          if (existing && existing.status !== "published") {
            (updates as any).publishedAt = new Date();
          }
        }
        
        await db.updateBlogPost(id, updates);
        return { success: true };
      }),

    // Admin: Delete blog post
    deletePost: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        
        await db.deleteBlogPost(input.id);
        return { success: true };
      }),

    // Admin: Generate social media graphic for a blog post
    generateSocialGraphic: protectedProcedure
      .input(
        z.object({
          postId: z.number(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }

        // Get the blog post
        const post = await db.getBlogPostById(input.postId);
        if (!post) {
          throw new Error("Blog post not found");
        }

        // Generate the social graphic
        const imageUrl = await generateSocialGraphic(
          post.title,
          post.category || "Blog",
          post.excerpt || undefined
        );

        // Update the blog post with the new featured image
        await db.updateBlogPost(input.postId, {
          featuredImage: imageUrl,
        });

        return { success: true, imageUrl };
      }),

    // Track share button click
    trackShare: publicProcedure
      .input(
        z.object({
          postSlug: z.string(),
          platform: z.enum(["twitter", "facebook", "linkedin", "reddit", "native"]),
          referrer: z.string().optional(),
          userAgent: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        await shareAnalyticsDb.recordShareClick(input);
        return { success: true };
      }),

    // Admin: Get share analytics for a post
    getPostShareAnalytics: protectedProcedure
      .input(z.object({ postSlug: z.string() }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        return await shareAnalyticsDb.getPostShareAnalytics(input.postSlug);
      }),

    // Admin: Get all share analytics
    getAllShareAnalytics: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized");
      }
      return await shareAnalyticsDb.getAllShareAnalytics();
    }),

    // Admin: Get shares by platform
    getSharesByPlatform: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized");
      }
      return await shareAnalyticsDb.getSharesByPlatform();
    }),

    // Admin: Get recent share activity
    getRecentShareActivity: protectedProcedure
      .input(z.object({ limit: z.number().optional() }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        return await shareAnalyticsDb.getRecentShareActivity(input.limit);
      }),
  }),

  // Chat sessions and AI-to-human handoff
  chat: router({
    // Create or get chat session
    upsertSession: publicProcedure
      .input(z.object({ sessionId: z.string() }))
      .mutation(async ({ input }) => {
        return await db.upsertChatSession(input.sessionId);
      }),

    // Get session details
    getSession: publicProcedure
      .input(z.object({ sessionId: z.string() }))
      .query(async ({ input }) => {
        return await db.getChatSession(input.sessionId);
      }),

    // Add message to session
    addMessage: publicProcedure
      .input(
        z.object({
          sessionId: z.string(),
          role: z.enum(["user", "assistant", "owner"]),
          content: z.string(),
          metadata: z.string().optional(), // JSON string
        })
      )
      .mutation(async ({ input }) => {
        await db.addChatMessage(input);
        return { success: true };
      }),

    // Get all messages for a session
    getMessages: publicProcedure
      .input(z.object({ sessionId: z.string() }))
      .query(async ({ input }) => {
        return await db.getChatMessages(input.sessionId);
      }),

    // Update interest level
    updateInterestLevel: publicProcedure
      .input(
        z.object({
          sessionId: z.string(),
          level: z.enum(["browsing", "interested", "serious", "ready_to_buy"]),
        })
      )
      .mutation(async ({ input }) => {
        await db.updateInterestLevel(input.sessionId, input.level);
        return { success: true };
      }),

    // Request handoff to human
    requestHandoff: publicProcedure
      .input(
        z.object({
          sessionId: z.string(),
          reason: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        await db.requestHandoff(input.sessionId, input.reason);
        
        // Notify owner via push notification
        await notifyOwner({
          title: "🤝 Customer Needs Your Help",
          content: `A customer is ready to talk! Reason: ${input.reason}\n\nSession ID: ${input.sessionId}\n\nPlease check the Live Chat Dashboard to take over the conversation.`,
        });
        
        return { success: true };
      }),

    // Owner takes over session
    ownerTakeOver: protectedProcedure
      .input(z.object({ sessionId: z.string() }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        
        await db.ownerTakeOver(input.sessionId);
        return { success: true };
      }),

    // Owner releases session back to AI
    ownerRelease: protectedProcedure
      .input(z.object({ sessionId: z.string() }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        
        await db.ownerRelease(input.sessionId);
        return { success: true };
      }),

    // Update session notes and tags
    updateNotesAndTags: protectedProcedure
      .input(z.object({
        sessionId: z.string(),
        notes: z.string().nullable(),
        tags: z.array(z.string()).nullable(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        
        await db.updateSessionNotesAndTags(input.sessionId, input.notes, input.tags);
        return { success: true };
      }),

    // Get all active sessions (for owner dashboard)
    getActiveSessions: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized");
      }
      
      return await db.getActiveChatSessions();
    }),

    // Get sessions needing handoff
    getHandoffSessions: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized");
      }
      
      return await db.getHandoffSessions();
    }),

    // Get sessions where owner is active
    getOwnerActiveSessions: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized");
      }
      
      return await db.getOwnerActiveSessions();
    }),
  }),

  // Quick reply templates
  quickReplies: router({
    // Get all templates for current user
    getAll: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized");
      }
      
      return await db.getQuickReplyTemplates(ctx.user.id);
    }),

    // Create new template
    create: protectedProcedure
      .input(z.object({
        label: z.string().min(1).max(100),
        message: z.string().min(1),
        sortOrder: z.number().default(0),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        
        await db.createQuickReplyTemplate(ctx.user.id, input.label, input.message, input.sortOrder);
        return { success: true };
      }),

    // Update template
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        label: z.string().min(1).max(100),
        message: z.string().min(1),
        sortOrder: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        
        await db.updateQuickReplyTemplate(input.id, ctx.user.id, input.label, input.message, input.sortOrder);
        return { success: true };
      }),

    // Delete template
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized");
        }
        
        await db.deleteQuickReplyTemplate(input.id, ctx.user.id);
        return { success: true };
      }),
  }),

  // Saved cabinet designs for shareable links
  savedDesigns: router({
    save: publicProcedure
      .input(
        z.object({
          cabinetType: z.enum(["2-player", "4-player"]),
          hasComputer: z.boolean(),
          buttonType: z.enum(["standard", "led"]),
          hasCustomArtwork: z.boolean().default(false),
          hasLightGuns: z.boolean().default(false),
          hasRgbTrackball: z.boolean().default(false),
          bodyColor: z.string().optional(),
          trimColor: z.string().optional(),
          buttonColors: z.string().optional(), // JSON string
          sidePanelGraphic: z.string().optional(),
          controlPanelOverlay: z.string().optional(),
          basePrice: z.string(),
          totalPrice: z.string(),
          artworkNotes: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const designId = await db.saveDesign(input);
        return { designId, url: `/design/${designId}` };
      }),
    
    getById: publicProcedure
      .input(z.object({ designId: z.string() }))
      .query(async ({ input }) => {
        const design = await db.getDesignById(input.designId);
        if (!design) {
          throw new Error("Design not found");
        }
        
        // Increment view count
        await db.incrementDesignViews(input.designId);
        
        return design;
      }),
  }),

  // Admin panel for order management
  admin: router({
    // Get all orders (admin only)
    getAllOrders: protectedProcedure.query(async ({ ctx }) => {
      if (ctx.user.role !== "admin") {
        throw new Error("Unauthorized: Admin access required");
      }
      
      const orders = await db.getAllOrders();
      return orders;
    }),

    // Update order status (admin only)
    updateOrderStatus: protectedProcedure
      .input(
        z.object({
          orderId: z.number(),
          status: z.enum(["pending", "confirmed", "in_progress", "completed", "cancelled"]),
        })
      )
      .mutation(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized: Admin access required");
        }
        
        await db.updateOrderStatus(input.orderId, input.status);
        return { success: true };
      }),

    // Get order by ID (admin only)
    getOrderById: protectedProcedure
      .input(z.object({ orderId: z.number() }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== "admin") {
          throw new Error("Unauthorized: Admin access required");
        }
        
        const order = await db.getOrderById(input.orderId);
        if (!order) {
          throw new Error("Order not found");
        }
        
        return order;
      }),
  }),

  // Configurator session tracking
  configurator: router({    
    // Save configurator session when user completes configuration
    saveSession: publicProcedure
      .input(
        z.object({
          email: z.string().email(),
          name: z.string().optional(),
          cabinetType: z.enum(["2-player", "4-player"]),
          hasComputer: z.boolean(),
          buttonType: z.enum(["standard", "led"]),
          hasCustomArtwork: z.boolean(),
          hasLightGuns: z.boolean(),
          hasRgbTrackball: z.boolean(),
          artworkNotes: z.string().optional(),
          totalPrice: z.number(),
        })
      )
      .mutation(async ({ input, ctx }) => {
        const sessionId = await db.createConfiguratorSession({
          ...input,
          totalPrice: input.totalPrice.toString(),
        });
        
        // Track lead activity (+30 points - completed configuration)
        await db.trackLeadActivity(
          input.email,
          'cabinet_config',
          ctx.user?.id,
          input.name,
          { 
            cabinetType: input.cabinetType,
            totalPrice: input.totalPrice,
            source: 'configurator'
          }
        );
        
        return { success: true, sessionId };
      }),
    
    // Mark session as quote requested
    markQuoteRequested: publicProcedure
      .input(z.object({ sessionId: z.number() }))
      .mutation(async ({ input }) => {
        await db.markSessionQuoteRequested(input.sessionId);
        return { success: true };
      }),
    
    // Unsubscribe from follow-up emails
    unsubscribe: publicProcedure
      .input(z.object({ sessionId: z.number() }))
      .mutation(async ({ input }) => {
        await db.unsubscribeSession(input.sessionId);
        return { success: true };
      }),
  }),

  // Lead scoring system
  leads: router({
    // Get all leads sorted by score
    getAll: protectedProcedure
      .input(z.object({
        tier: z.enum(['hot', 'warm', 'cold']).optional(),
        limit: z.number().optional(),
        offset: z.number().optional(),
      }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') {
          throw new Error('Unauthorized: Admin access required');
        }
        
        const leads = await db.getAllLeads(
          input.tier,
          input.limit || 100,
          input.offset || 0
        );
        
        return leads;
      }),

    // Get lead by email
    getByEmail: protectedProcedure
      .input(z.object({ email: z.string().email() }))
      .query(async ({ ctx, input }) => {
        if (ctx.user.role !== 'admin') {
          throw new Error('Unauthorized: Admin access required');
        }
        
        return await db.getLeadByEmail(input.email);
      }),

    // Get lead statistics
    getStats: protectedProcedure
      .query(async ({ ctx }) => {
        if (ctx.user.role !== 'admin') {
          throw new Error('Unauthorized: Admin access required');
        }
        
        return await db.getLeadStats();
      }),
  }),
});

export type AppRouter = typeof appRouter;
