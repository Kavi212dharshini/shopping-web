
import { useEffect, useState } from "react";

function Stats() {
  const stats = [
    { number: 120, label: "Projects Completed", suffix: "+" },
    { number: 50, label: "Happy Clients", suffix: "+" },
    { number: 5, label: "Years Experience", suffix: "+" },
    { number: 15, label: "Creative Members", suffix: "+" }
  ];

  const [counts, setCounts] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const duration = 2000;
    const interval = 20;
    const steps = duration / interval;

    const timer = setInterval(() => {
      setCounts((previous) =>
        stats.map((item, index) =>
          Math.min(
            item.number,
            previous[index] + Math.ceil(item.number / steps)
          )
        )
      );
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="stats section" id="stats">
      <div className="stats-heading">
        <span>OUR ACHIEVEMENTS</span>
        <h2>Numbers that speak.</h2>
      </div>

      <div className="stats-grid">
        {stats.map((item, index) => (
          <div className="stat-card" key={item.label}>
            <h3>
              {counts[index]}{item.suffix}
            </h3>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stats;
