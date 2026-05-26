import { describe, it, expect } from 'vitest';
import { appRouter } from './routers';
import type { TrpcContext } from './_core/context';

describe('Add Blog Post', () => {
  it('should add the gaming rights blog post', async () => {
    // Create a caller with owner context
    const ctx: TrpcContext = {
      user: {
        id: 1,
        openId: process.env.OWNER_OPEN_ID || 'test-owner',
        name: 'Test Owner',
        email: 'owner@test.com',
        role: 'admin',
        loginMethod: 'manus',
        createdAt: new Date(),
        updatedAt: new Date(),
        lastSignedIn: new Date(),
        ownerStatus: 'available'
      },
      req: {} as any,
      res: {} as any
    };
    
    const caller = appRouter.createCaller(ctx);

    const result = await caller.blog.createPost({
      title: "The Battle for Gaming Rights: How Corporate Control Is Undermining Arcadia's Golden Age",
      slug: "battle-for-gaming-rights-corporate-control",
      content: `Gather 'round, gamers. If you care about retro games, physical media, and actually owning what you pay for, there's a quiet war happening in the background of your hobby. It's a fight over copyright, digital distribution, and preservation—and it raises a hard question: who really controls the games that defined our Golden Age of arcades?

## When Arcades Ruled: Simple Money, Simple Ownership

![Golden Age arcade cabinets](/blog-images/golden-age-arcade.jpg)

For many of us, the Golden Age of gaming wasn't about subscriptions, licenses, or "access." It was about walking into a dimly lit arcade, pockets full of quarters, and seeing Pac-Man, Donkey Kong, or Street Fighter II glowing in a row of cabinets.

Back then, the rules felt simple. You put in a coin, you get a game. If you bought a cartridge or disc, it lived on your shelf until the plastic cracked or the system died. No end-user license agreements were telling you that the thing in your hand was just a "limited, revocable license."

At G&G Arcade, that's the feeling every custom cabinet is trying to recapture—a physical, reliable experience that doesn't depend on a login server or a terms-of-service update.

## Preservation vs. Piracy: When Enforcement Goes Too Far

Fast forward to today, and the landscape looks very different. Digital stores vanish, online checks kill old games, and some of the biggest names in the industry have turned copyright enforcement into a core business function.

Nintendo is the most visible example. Over the past decade, it has aggressively pursued ROM sites and emulation projects, winning multi-million-dollar settlements against platforms like LoveROMs and LoveRETRO, and shutting down prominent Switch emulator Yuzu with a 2.4 million dollar settlement and a permanent injunction.

Legally, Nintendo is entirely within its rights to defend its IP. But here's the problem: most classic games are no longer sold in any legal form. A major study by the Video Game History Foundation and the Software Preservation Network found that only about 13 percent of classic U.S. games released before 2010 are still commercially available. That means nearly 9 out of 10 older games can only be accessed via original hardware, specialist archives, or—yes—unofficial copies and emulation.

So when companies crack down on ROM sites without offering legal ways to play most of their back catalog, it feels less like "stopping piracy" and more like locking away gaming history while still insisting they're doing enough to preserve it.

## The Digital Ownership Problem

![Digital vs Physical games comparison](/blog-images/digital-vs-physical.jpg)

At the same time, digital distribution has rewired our relationship to ownership. On paper, you "buy" a game. In practice, you get a license that can vanish if:

- A storefront shuts down.
- A publisher pulls a title over rights issues.
- A platform decides your hardware is "too old" to support.

This isn't hypothetical. Studies and reports on the modern games market have highlighted a growing tension: the industry leans harder into digital-only releases and live services, while players increasingly realize they don't control the products they've spent thousands on.

That's why debates around resale rights, used digital games, and EULAs keep resurfacing—especially in regions like the EU, where some advocates are pushing for the right to resell digital licenses just like physical copies.

## Why Retro and Arcades Are Surging Back

Put all of this together—aggressive IP enforcement, fragile digital ownership, and disappearing classics—and it's no surprise that retro and arcade-style gaming are booming.

Market research shows arcade and amusement-style gaming continuing to grow as a multi-billion-dollar sector, driven by nostalgia, location-based entertainment, and a hunger for tactile, in-person experiences. Reports on retro and classic gaming trends echo the same theme: people want games they can see, touch, and keep, not just icons that can be revoked from a library.

That's the real "why" behind the resurgence:

- Retro cabinets and hardware feel stable in a world of disappearing digital libraries.
- Physical controls—sticks, buttons, lightguns—offer a kind of engagement that pure screen-tapping can't match.
- A home arcade setup becomes a personal archive, not just a subscription tier.

## Respect, Not Repression: A Better Way Forward

None of this means creators shouldn't be paid or that piracy is automatically righteous. Artists, studios, and hardware makers deserve to be compensated. But there's a difference between protecting your work and treating your most dedicated fans like a threat.

A healthier future for gaming rights would look something like this:

- Publishers offering more robust, reasonably priced access to classic catalogs, rather than relying on nostalgia as a limited-time premium upsell.
- Legal frameworks that recognize preservation as a public good, giving libraries and museums more freedom to keep games alive once they fall out of commercial print.
- Clear, honest communication about what a "purchase" actually means—and maybe, one day, the legal right to transfer or resell a digital license like a physical game.

Gamers aren't just customers. They're archivists, community builders, and the reason these brands still have value decades later. Treat them with respect, and they'll keep supporting the franchises they love. Treat them like a problem to be managed, and they'll start looking for ways to opt out.

## Taking Control of Your Own Golden Age

![Modern home arcade setup](/blog-images/home-arcade-setup.jpg)

This is where a home arcade or high-quality custom cabinet stops being just a cool toy and starts feeling like a statement. When you invest in a solid build with the games that matter to you, no company can flip a server switch and erase that experience.

At G&G Arcade, that's the mission:

- Recreate the feeling of the Golden Age with modern reliability.
- Build cabinets meant to last years, not just a hardware cycle.
- Give you a physical space for your favorite games, outside the reach of disappearing storefronts and shifting license agreements.

If you're tired of wondering which game will be delisted next or whether you'll still have access to your purchases in ten years, a home arcade is one way to take some control back.

**Create your own Golden Age—one cabinet, one game, one family game night at a time.**`,
      excerpt: "A deep dive into the battle over gaming rights, digital ownership, and why retro arcade cabinets are more than nostalgia—they're a statement about who controls your gaming experience.",
      featuredImage: "/blog-images/golden-age-arcade.jpg",
      status: "published"
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
    
    console.log('✅ Blog post added successfully!');
  });
});
