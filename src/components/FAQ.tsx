import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "What is Phammar?",
    answer:
      "Bala blu bala symbol townhall from 50million townhall our agbado corn recruit blu transmission army mpower generated army our different different our bala broooom youths blu corn agbado garri 50million our recruit garri blu electricty eneme down-payment tia-tia bala agbado super 50million symbol bulaba our mpower townhall townhall corn super",
  },
  {
    question: "How does Phammar work?",
    answer:
      "Phammar works by integrating the townhall system with multiple corn recruits and transmission layers, enabling efficient mpower generation and youth recruitment strategies in various sectors.",
  },
  {
    question: "Is Phammar available worldwide?",
    answer:
      "Currently, Phammar's deployment is focused on key regions with symbolic super towns. Expansion plans are underway to include more global locations in the near future.",
  },
  {
    question: "How can I get started with Phammar?",
    answer:
      "To get started, visit our official site and click the 'GET STARTED' button. You can sign up for updates and find detailed guides tailored to your needs.",
  },
];

const FAQ = () => {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const toggleIndex = (index: number) => {
    setOpenIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section className="bg-blue-50 min-h-screen flex flex-col items-center py-8 px-4">
      <div className="max-w-3xl w-full">
        <div className="mb-6 flex justify-center">
          <button
            className="flex items-center gap-2 bg-white rounded-md px-4 py-2 shadow text-teal-600 font-semibold hover:text-teal-700"
            onClick={() => alert("Get started clicked!")}
          >
            <svg
              xmlns="https://cdn-icons-png.flaticon.com/512/2353/2353678.png"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 16h-1v-4h-1m4 0h-1v4h-1m2-9h.01M7 12h.01"
              />
            </svg>
            GOT QUESTIONS, WE HAVE ANSWERS
          </button>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-8 text-center">
          Frequently Asked Questions
        </h1>

        <div className="space-y-4">
          {faqData.map((item, index) => {
            const isOpen = openIndexes.includes(index);
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg cursor-pointer"
                onClick={() => toggleIndex(index)}
              >
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-900">
                    {item.question}
                  </h2>
                  <span className="text-2xl font-bold select-none">
                    {isOpen ? "−" : "+"}
                  </span>
                </div>

                {isOpen && (
                  <p className="mt-4 text-gray-600 leading-relaxed text-sm sm:text-base">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* 👇 Added "Still have questions?" section here */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Still have questions?
          </h2>
          <p className="text-gray-700 mb-4">We're here to help you!</p>
          <button
            className="bg-white rounded-full px-6 py-3 text-black font-semibold shadow hover:bg-gray-100 transition"
            onClick={() => alert("Contact Us clicked!")}
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
