
import { useState } from "react";

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const questions = [
    {
      question: "What is NEXORA?",
      answer:
        "NEXORA is a creative digital studio focused on design, technology and innovative digital experiences."
    },
    {
      question: "What services do we provide?",
      answer:
        "We provide web design, web development, UI/UX design, branding and digital solutions."
    },
    {
      question: "How can I start a project?",
      answer:
        "You can contact our team through the Let's Talk section and share your project requirements."
    },
    {
      question: "Why choose NEXORA?",
      answer:
        "We combine creativity, modern technology and user-friendly design to create meaningful digital experiences."
    },
    {
      question: "Do you create responsive websites?",
      answer:
        "Yes! We design websites that work smoothly on desktops, tablets and mobile devices."
    }
  ];

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq section" id="faq">

      <div className="faq-heading">
        <span className="faq-label">06 — HAVE QUESTIONS?</span>

        <h2>
          Frequently asked
          <span> questions.</span>
        </h2>

        <p>
          Everything you need to know about NEXORA.
        </p>
      </div>

      <div className="faq-container">
        {questions.map((item, index) => (
          <div
            className={`faq-item ${
              activeIndex === index ? "active" : ""
            }`}
            key={index}
          >
            <button
              className="faq-question"
              onClick={() => handleToggle(index)}
              aria-expanded={activeIndex === index}
            >
              <span className="faq-number">
                0{index + 1}
              </span>

              <span className="faq-question-text">
                {item.question}
              </span>

              <span className="faq-icon">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            {activeIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>

    </section>
  );
}

export default FAQ;
