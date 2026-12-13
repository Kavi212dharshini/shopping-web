
import { useEffect, useState } from "react";

function Hero() {
  const [typedText, setTypedText] = useState("");

  const words = ["Creative.", "Innovative.", "Different."];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    let index = 0;
    const currentWord = words[wordIndex];

    setTypedText("");

    const typing = setInterval(() => {
      setTypedText(currentWord.slice(0, index + 1));
      index++;

      if (index >= currentWord.length) {
        clearInterval(typing);
      }
    }, 15)

    return () => clearInterval(typing);
  }, [wordIndex]);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((previous) => (previous + 1) % words.length);
    },2600)

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero section" id="home">

      <div className="hero-glow glow-one"></div>
      <div className="hero-glow glow-two"></div>

      <div className="hero-content">
        <span className="hero-tag">
          ✦ CREATIVE DIGITAL STUDIO
        </span>

        <h1>
          THINK BEYOND
          <br />
          <span>DIGITAL.</span>
        </h1>

        <h2>
          We create {typedText}
        </h2>

        <p>
          We transform bold ideas into beautiful digital
          experiences through design, creativity and technology.
        </p>

        <div className="hero-buttons">
          <a href="#work" className="hero-btn">
            Explore Our Work ↗
          </a>

          <a href="#contact" className="hero-link">
            Let's Talk →
          </a>
        </div>
      </div>

      <div className="hero-orbit">
        <div className="orbit-circle orbit-one"></div>
        <div className="orbit-circle orbit-two"></div>
        <div className="orbit-center">N</div>
      </div>

      <div className="hero-bottom">
        <span>DESIGN WITH PURPOSE</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

    </section>
  );
}

export default Hero;
