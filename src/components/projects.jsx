import p1 from '../assets/p1.png';
import p2 from '../assets/p2.png';

function Projects() {
  const projects = [
    {
      title: "Quiz Test Practice Website",
      description:
        "An interactive web platform that allows users to practice quizzes, test their knowledge, and receive instant feedback through a simple and user-friendly interface.",
      image: p1,
      github: "https://github.com/akalya15-09-03/Quiz-Test-practice",
      vercel: "https://quiz-test-practice.vercel.app/",
    },
    {
      title: "Blood Donation Website",
      description:
        "An online platform that connects blood donors with recipients and hospitals, enabling easy donor registration, blood requests, and timely access to life-saving blood through a user-friendly interface.",
      image: p2,
      github: "https://github.com/akalya15-09-03/Blood",
      vercel: "https://blood-donation-website.vercel.app/",
    },
  ];

  return (
    <section
      id="projects"
      style={{
        padding: "40px",
        maxWidth: "1200px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>Projects</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "25px",
        }}
      >
        {projects.map((project, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              borderRadius: "12px",
              boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
              backgroundColor: "#fff",
              overflow: "hidden",
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "15px" }}>
              <h4 style={{ marginBottom: "8px" }}>{project.title}</h4>

              <p
                style={{
                  fontSize: "0.9rem",
                  color: "#2D3748",
                  marginBottom: "15px",
                }}
              >
                {project.description}
              </p>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                style={{
                  textDecoration: "none",
                  backgroundColor: "#38A169",
                  color: "#fff",
                  padding: "8px 16px",
                  borderRadius: "6px",
                  display: "inline-block",
                  marginRight: "10px",
                }}
              >
                View on GitHub
              </a>
               <a
                href={project.vercel}
                target="_blank"
                rel="noreferrer"
                style={{
                  textDecoration: "none",
                  backgroundColor: "#0000FF",
                  color: "#fff",
                  padding: "8px 16px",
                  borderRadius: "6px",
                  display: "inline-block",
                }}
              >
                View on vercel
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
