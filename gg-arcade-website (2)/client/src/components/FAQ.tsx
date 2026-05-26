import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ_DATA = [
  {
    question: "What is the design process?",
    answer: "We start with a consultation to understand your vision, theme preferences, and specific requirements. You can choose from our existing designs or work with us to create a completely custom artwork package. We'll provide mockups for your approval before production begins.",
  },
  {
    question: "How much do cabinets cost?",
    answer: "2-Player cabinets start at $2,800 (without computer) or $4,900 (with computer). 4-Player cabinets start at $5,600 (includes computer). Additional options include LED buttons (+$300), custom artwork (+$600), light guns (+$300), and RGB trackball (+$300). Use our configurator to get an exact price for your build.",
  },
  {
    question: "Do you offer financing?",
    answer: "Yes! We offer flexible financing options. During your consultation, we'll discuss payment plans that work for your budget. Contact us to learn more about available financing options.",
  },
  {
    question: "Why can't I checkout directly on the website?",
    answer: "Every cabinet is built-to-order and confirmed with you before we start. After you submit your configuration, we verify artwork details, shipping logistics, and build timeline, then send a final quote for approval. This prevents surprises and ensures your cabinet is exactly what you want.",
  },
  {
    question: "What components are included?",
    answer: "Our cabinets include professional arcade components: Suzo-Happ joysticks, arcade-grade buttons, Pacto Tech encoders, LCD marquee display, internal speakers with amplifier, CNC-cut MDF cabinet construction, full vinyl artwork, tempered glass screen protection, and all necessary wiring and mounting hardware. Computer-equipped models include a Beelink mini PC, 4TB SSD, and wireless controllers.",
  },
  {
    question: "How long does it take to build?",
    answer: "Standard builds typically take 4-6 weeks from order confirmation to delivery. Custom artwork projects may require additional time for design approval and production. We'll keep you updated throughout the entire build process.",
  },
  {
    question: "Do you ship nationwide?",
    answer: "Yes. We ship nationwide via residential freight delivery to your address (doorstep/threshold). You'll be responsible for moving the cabinet inside. Enter your ZIP during the quote request to see an estimated shipping cost. Shipping is an estimate and will be confirmed before you approve the build. We'll provide weight/dimensions and handling tips ahead of delivery so there are no surprises. Optional upgrades may be available by location (liftgate, appointment scheduling).",
  },
  {
    question: "How is the software experience set up?",
    answer: "Every cabinet is configured as a complete, ready-to-play system with a clean front-end, optimized controls, and Arcade Assistant included standard. During the quote process, we confirm your preferences (favorite systems, play style, and any must-have features like light guns) and tailor the setup for a smooth, reliable experience.",
  },
  {
    question: "What is the warranty?",
    answer: "Every G&G Arcade cabinet is built to last and backed by a 1-year limited warranty covering our craftsmanship and the hardware we install. We stand behind the quality of every cabinet we build, with full warranty details provided in our written warranty policy.",
  },
  {
    question: "Do you offer repairs or upgrades?",
    answer: "Yes! We provide ongoing support, repairs, and upgrade services for all our cabinets. Whether you need a component replacement, want to add new features, or need technical assistance, we're here to help.",
  },
  {
    question: "Can I customize the button layout?",
    answer: "Yes, we can customize button layouts to match specific game requirements or personal preferences. Let us know your needs during the consultation, and we'll design a layout that works for you.",
  },
  {
    question: "What about light guns?",
    answer: "We offer the RS3 Reaper light gun system as an add-on. This modern light gun solution works with LCD screens and supports all classic light gun games. The 2-gun kit is perfect for games like Time Crisis, House of the Dead, and classic arcade shooters.",
  },
  {
    question: "What is Arcade Assistant?",
    answer: "Arcade Assistant is included with your cabinet for the life of the cabinet for the original purchaser. It's the intelligent operating layer that manages game launching, high score tracking, controller configuration, LED lighting, system health monitoring, and more. Core software support and updates are provided under our Software Support Policy and are limited to the functions and services maintained by G&G Arcade.",
  },
  {
    question: "What makes G&G Arcade different from other cabinet builders?",
    answer: "Arcade Assistant is our major differentiator. Most arcade cabinets are just collections of games with a launcher. Our cabinets include Arcade Assistant—an intelligent system with 9 specialized personalities that handle everything from controller diagnostics to tournament modes to LED lighting control. It transforms your cabinet into a smart, self-managing system that gets better over time. Plus, it's included at no extra cost with every cabinet.",
  },
  {
    question: "Do I need technical knowledge to use Arcade Assistant?",
    answer: "No! Arcade Assistant works automatically behind the scenes. It routes tasks to the right specialist personality without you needing to switch modes or configure anything. Whether it's launching games, tracking high scores, or managing LED lighting, the system handles it intelligently. Advanced users can dive deeper, but casual users get all the benefits without any complexity.",
  },
];

export default function FAQ() {
  const isLastItem = (index: number) => index === FAQ_DATA.length - 1;
  
  return (
    <Accordion type="single" collapsible className="w-full space-y-6">
      {FAQ_DATA.map((faq, index) => (
        <AccordionItem
          key={index}
          value={`item-${index}`}
          className={`bg-gray-900 border border-purple-600 rounded-lg px-6 data-[state=open]:border-pink-500 ${
            isLastItem(index) ? 'shadow-[0_8px_32px_-4px_rgba(168,85,247,0.4)]' : ''
          }`}
        >
          <AccordionTrigger className="text-left text-lg font-bold text-purple-400 hover:text-pink-400 hover:no-underline">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="text-gray-300 pt-2">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
