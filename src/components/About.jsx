function About() {
    return (
        <section
            id="about"
            style={{
                padding: "40px",
                maxWidth: "900px",
                margin: "0 auto",
                backgroundColor: "#f8fafc",
                textAlign: "center",
            }}
        >
            <h2 style={{ marginBottom: "20px" }}>About Me</h2>

            <p
                style={{
                    fontSize: "1rem",
                    lineHeight: "1.6",
                    marginBottom: "25px",
                }}
                className="text-dark-gray"
            >
                I am a frontend developer student learning HTML, CSS, JavaScript, and
                React. I have completed frontend courses and earned certification from
                Edula. I enjoy building clean and responsive user interfaces and
                continuously improving my skills.
            </p>
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    gap: "15px",
                    flexWrap: "wrap",
                }}
            >
                <div>
                    💻 <strong>Frontend Skills</strong>
                    <p style={{ marginTop: "8px" }} className="text-blue">
                        HTML, CSS, JavaScript, React
                    </p>
                </div>

                <div
                    style={{
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                        padding: "15px 20px",
                        minWidth: "180px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    }}
                >
                    🎓 <strong>Certifications</strong>
                    <p style={{ marginTop: "8px" }} className="text-green">
                        Oracle, NPTEL
                    </p>
                </div>

                <div
                    style={{
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                        padding: "15px 20px",
                        minWidth: "180px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    }}
                >
                    🚀 <strong>Goals</strong>
                    <p style={{ marginTop: "8px" }} className="text-red">
                        Build real-world React projects
                    </p>
                </div>
            </div>
        </section>
    );
}

export default About;
