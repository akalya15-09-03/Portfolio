function Hero() {
    return (
        <section
            className="hero"
            style={{
                padding: "60px 200px",
                textAlign: "center",
            }}
        >
            <img
                src="src/assets/Akalya.jpeg"
                alt="profile"
                style={{
                    width: "140px",
                    height: "140px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    marginBottom: "20px",
                }}
            />

            <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>
                Akalya R
            </h1>

            <h3 style={{ color: "#E53E3E", marginBottom: "15px" }}>
                Frontend Developer
            </h3>

            <p
                style={{
                    maxWidth: "600px",
                    margin: "0 auto 25px",
                    color: "#2D3748",
                    lineHeight: "1.6",
                }}
            >
                Self-taught frontend developer passionate about React. I love building
                modern, responsive, and user-friendly web applications with Sql connectivity.
            </p>


            <div style={{ marginBottom: "25px" }}>
                <span style={{ margin: "0 10px" }}>⚛️ React</span>
                <span style={{ margin: "0 10px" }}>🧩 JavaScript</span>
                <span style={{ margin: "0 10px" }}>🎨 SQL Connectivity</span>
            </div>

        </section>
    );
}

export default Hero;
