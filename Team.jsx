
const teamMembers = [
  {
    id: 1,
    name: "Alex Morgan",
    role: "Creative Director",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600"
  },
  {
    id: 2,
    name: "Sophia Lee",
    role: "UI/UX Designer",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600"
  },
  {
    id: 3,
    name: "Daniel Smith",
    role: "Web Developer",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600"
  },
  {
    id: 4,
    name: "Emma Wilson",
    role: "Brand Designer",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600"
  }
];

function Team() {
  return (
    <section className="team section" id="team">

      <div className="team-heading">
        <span>07 — OUR CREATIVE MINDS</span>
        <h2>
          Meet the <span>team.</span>
        </h2>
        <p>
          The people behind our creative digital experiences.
        </p>
      </div>

      <div className="team-grid">
        {teamMembers.map((member) => (
          <div className="team-card" key={member.id}>

            <div className="team-image">
              <img
                src={member.image}
                alt={member.name}
                loading="lazy"
              />
            </div>

            <div className="team-info">
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Team;
