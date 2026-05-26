import Navigation from "@/components/Navigation";
import { Link } from "wouter";

export default function PrivacyPolicy() {
  return (
    <div style={{ background: "#0a0a0a", color: "#f0ede6", minHeight: "100vh", fontFamily: "'Barlow', 'Inter', sans-serif" }}>
      <Navigation />
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "120px 24px 80px" }}>
        <div style={{ fontFamily: "'Barlow Condensed', 'Inter', sans-serif", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "4px", textTransform: "uppercase", color: "#39ff14", marginBottom: "16px" }}>
          Legal
        </div>
        <h1 style={{ fontFamily: "'Bebas Neue', 'Inter', sans-serif", fontSize: "clamp(2.5rem, 8vw, 5rem)", letterSpacing: "3px", color: "#ffffff", lineHeight: 1, marginBottom: "16px" }}>
          Privacy Policy
        </h1>
        <p style={{ color: "#888880", fontSize: "0.9rem", marginBottom: "48px" }}>
          Last updated: March 18, 2026
        </p>

        {[
          {
            title: "1. Who We Are",
            body: "G&G Arcade LLC (\"G&G Arcade\", \"we\", \"us\", or \"our\") operates the website ggarcadeai.com. We build custom arcade cabinets and provide related services. This Privacy Policy explains how we collect, use, and protect your personal information when you visit our website or interact with our services.",
          },
          {
            title: "2. Information We Collect",
            body: "We collect information you provide directly to us, including: contact form submissions (name, email, phone, business name, message), newsletter sign-up email addresses, and business inquiry details submitted through our For Business form. We also collect standard web analytics data such as pages visited, time on site, and general geographic region through our analytics platform. We do not collect payment information directly — any future payment processing is handled by third-party providers.",
          },
          {
            title: "3. How We Use Your Information",
            body: "We use the information we collect to: respond to your inquiries and contact form submissions, send you newsletters and updates if you have subscribed, improve our website content and user experience, and fulfill any orders or service agreements. We will never sell your personal information to third parties.",
          },
          {
            title: "4. Dewey — Our AI Chat Assistant",
            body: "Our website includes Dewey, an AI-powered chat assistant. Conversations with Dewey are processed in real time to generate responses. Chat messages may be temporarily stored to maintain conversation context within a session. We do not permanently store the content of individual chat conversations linked to personally identifiable information. Dewey is powered by third-party AI infrastructure; by using the chat feature, you acknowledge that your messages are processed by our AI service provider.",
          },
          {
            title: "5. Cookies & Analytics",
            body: "We use cookies and similar tracking technologies to analyze website traffic and improve your experience. Our analytics platform collects anonymized usage data. You can disable cookies through your browser settings, though some features of the site may not function correctly without them. We do not use advertising cookies or sell data to ad networks.",
          },
          {
            title: "6. Third-Party Services",
            body: "Our website may include embedded content (such as YouTube videos) and links to third-party platforms. These third parties have their own privacy policies, and we are not responsible for their practices. We use the following third-party services: YouTube (embedded video content), ElevenLabs (AI voice for Dewey), and analytics infrastructure. Each of these services operates under their own privacy terms.",
          },
          {
            title: "7. Data Retention",
            body: "We retain contact form submissions and newsletter subscriptions for as long as necessary to fulfill the purpose for which they were collected or as required by law. You may request deletion of your data at any time by contacting us at the email address below.",
          },
          {
            title: "8. Your Rights",
            body: "You have the right to access, correct, or delete any personal information we hold about you. You may unsubscribe from our newsletter at any time using the unsubscribe link in any email we send. To exercise any of these rights, contact us at greg@arcadessistant.com.",
          },
          {
            title: "9. Children's Privacy",
            body: "Our website is not directed at children under the age of 13. We do not knowingly collect personal information from children. If you believe we have inadvertently collected information from a child, please contact us immediately.",
          },
          {
            title: "10. Changes to This Policy",
            body: "We may update this Privacy Policy from time to time. We will indicate the date of the most recent revision at the top of this page. Continued use of the website after any changes constitutes your acceptance of the updated policy.",
          },
          {
            title: "11. Contact Us",
            body: "If you have questions about this Privacy Policy, please contact us at: greg@arcadessistant.com | G&G Arcade LLC, Roanoke, VA.",
          },
        ].map((section) => (
          <div key={section.title} style={{ marginBottom: "40px", paddingBottom: "40px", borderBottom: "1px solid #1a1a1a" }}>
            <h2 style={{ fontFamily: "'Barlow Condensed', 'Inter', sans-serif", fontSize: "1.1rem", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "#39ff14", marginBottom: "12px" }}>
              {section.title}
            </h2>
            <p style={{ color: "#888880", fontSize: "0.95rem", lineHeight: 1.8 }}>{section.body}</p>
          </div>
        ))}

        <div style={{ marginTop: "48px", paddingTop: "32px", borderTop: "1px solid #242424", display: "flex", gap: "24px", flexWrap: "wrap" }}>
          <Link href="/" style={{ color: "#888880", textDecoration: "none", fontSize: "0.85rem" }}>← Back to Home</Link>
          <Link href="/terms" style={{ color: "#888880", textDecoration: "none", fontSize: "0.85rem" }}>Terms of Service →</Link>
        </div>
      </div>
    </div>
  );
}
