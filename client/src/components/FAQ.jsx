import { useState } from "react";

// faq section

const faqs = [
  {
    question: "Does my child need any prior coding knowledge?",
    answer:
      "No, this workshop is designed for complete beginners. We start from the basics and slowly move to more advanced topics using simple, visual tools.",
  },
  {
    question: "What do we need to attend the online classes?",
    answer:
      "A laptop or desktop with a stable internet connection is enough. We will share the exact software and account setup steps after registration.",
  },
  {
    question: "Will there be any project at the end of the workshop?",
    answer:
      "Yes, every student builds a small AI or robotics project of their own by the end of week 4 and presents it on the last day.",
  },
  {
    question: "What is the refund policy if we want to cancel?",
    answer:
      "You can request a full refund up to 3 days before the start date. After that, refunds are not available since seats are limited and reserved in advance.",
  },
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  function toggleFAQ(index) {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  }

  return (
    <section className="bg-white py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading font-bold text-2xl sm:text-3xl text-center text-darkText mb-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between text-left px-5 py-4 bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <span className="font-medium text-darkText text-sm sm:text-base">
                  {item.question}
                </span>
                <span className="text-brandPink text-xl flex-shrink-0 ml-3">
                  {openIndex === index ? "-" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <div className="px-5 py-4 text-gray-600 text-sm sm:text-base bg-white">
                  {item.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
