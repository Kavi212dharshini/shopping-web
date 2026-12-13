
import { useEffect, useState } from "react";

function Testimonials() {
  const testimonials = [
    {
      name: "Arun Kumar",
      role: "Business Owner",
      rating: 5,
      review:
        "NEXORA transformed our ideas into an amazing digital experience. The design was modern and professional.",
      initial: "A"
    },
    {
      name: "Priya Sharma",
      role: "Creative Professional",
      rating: 5,
      review:
        "The team understood our requirements and created a beautiful website with a smooth user experience.",
      initial: "P"
    },
    {
      name: "Rahul Verma",
      role: "Startup Founder",
      rating: 5,
      review:
        "A creative approach, excellent design and attention to detail made this project a great experience.",
      initial: "R"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((previous) =>
      (previous + 1) % testimonials.length
    );
  };

  const prevSlide = () => {
    setActiveIndex((previous) =>
      (previous - 1 + testimonials.length) % testimonials.length
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((previous) =>
        (previous + 1) % testimonials.length
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const current = testimonials[activeIndex];

  return (
    <section className="testimonials section" id="testimonials">

      <div className="testimonial-heading">
        <span>08 — CLIENT STORIES</span>

        <h2>
          Words from our <span>clients.</span>
        </h2>

        <p>Experiences that inspire us to create more.</p>
      </div>

      <div className="testimonial-card" key={activeIndex}>

        <div className="testimonial-stars">
          {"★".repeat(current.rating)}
        </div>

        <div className="testimonial-quote">“</div>

        <p className="testimonial-review">
          {current.review}
        </p>

        <div className="testimonial-person">

          <div className="testimonial-avatar">
            {current.initial}
          </div>

          <div>
            <h3>{current.name}</h3>
            <span>{current.role}</span>
          </div>

        </div>

      </div>

      <div className="testimonial-controls">

        <button onClick={prevSlide} aria-label="Previous review">
          ←
        </button>

        <span>
          0{activeIndex + 1} / 0{testimonials.length}
        </span>

        <button onClick={nextSlide} aria-label="Next review">
          →
        </button>

      </div>

    </section>
  );
}

export default Testimonials;
