function Hobbies() {
  const hobbies = [
    { name: "Coding", icon: "💻" },
    { name: "Learning New Technologies", icon: "🚀" },
    { name: "Listening to Music", icon: "🎧" },
    { name: "Reading Books", icon: "📚" },
  ];

  return (
    <section
      id="hobbies"
      style={{
        padding: "40px",
        maxWidth: "900px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Hobbies</h2>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          display: "flex",
          justifyContent: "center",
          gap: "15px",
          flexWrap: "wrap",
        }}
      >
        {hobbies.map((hobby, index) => (
          <li
            key={index}
            style={{
              border: "1px solid #ddd",
              borderRadius: "25px",
              padding: "12px 20px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              backgroundColor: "#fff",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span>{hobby.icon}</span>
            <span>{hobby.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Hobbies;
