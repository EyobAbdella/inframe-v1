"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function QASection() {
  const faqs = [
    {
      question: "What types of video production services do you offer?",
      answer:
        "We offer a comprehensive range of video production services including commercials, corporate videos, documentaries, music videos, event coverage, and social media content. Our team handles everything from pre-production planning to final delivery.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "Project timelines vary depending on scope and complexity. A simple video might take 2-3 weeks, while larger productions can take 2-3 months. We'll provide a detailed timeline during our initial consultation based on your specific needs.",
    },
    {
      question: "What is your pricing structure?",
      answer:
        "Our pricing is project-based and depends on factors like video length, complexity, location requirements, and post-production needs. We offer customized quotes after understanding your specific requirements and objectives.",
    },
    {
      question: "Do you provide scriptwriting and creative direction?",
      answer:
        "Yes! We offer full creative services including scriptwriting, storyboarding, and creative direction. Our team works collaboratively with you to develop concepts that align with your brand and messaging goals.",
    },
    {
      question: "Can you handle projects remotely?",
      answer:
        "Absolutely. We're equipped to handle both local and remote projects. We can collaborate virtually for planning and post-production, and we're also available to travel for on-location shoots when needed.",
    },
    {
      question: "What equipment do you use?",
      answer:
        "We use professional cinema-grade cameras, lighting equipment, and audio gear. Our post-production suite includes industry-standard software for editing, color grading, and visual effects to ensure the highest quality output.",
    },
  ];

  return (
    <section className="py-20 lg:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-6">
            Questions? Answers.
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about working with us.
          </p>
        </div>

        {/* Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-gray-200 rounded-2xl px-6 hover:border-orange-500 transition-colors duration-300"
            >
              <AccordionTrigger className="text-left text-lg font-semibold text-black hover:text-orange-600 py-6 hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pb-6 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            Still have questions? We're here to help.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-full transition-all duration-300 hover:shadow-lg"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
