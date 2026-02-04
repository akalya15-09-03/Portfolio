import cv from '../assets/cv.pdf';

function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: "40px",
        maxWidth: "900px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h2 style={{ marginBottom: "25px" }}>Contact</h2>

      <p style={{ marginBottom: "10px" }}>
        📧 Email:{" "}
        <a
          href="mailto:akalyaramamoorthi20@gmail.com"
          style={{ color: "#E53E3E", textDecoration: "none" }}
        >
          akalyaramamoorthi20@gmail.com
        </a>
      </p>

      <p style={{ marginBottom: "10px" }}>
        💬 WhatsApp:{" "}
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noreferrer"
          style={{ color: "#E53E3E", textDecoration: "none" }}
        >
          Chat on WhatsApp
        </a>
      </p>

      <p style={{ marginBottom: "20px" }}>
        🐙{" "}
        <a
          href="https://github.com/akalya15-09-03"
          target="_blank"
          rel="noreferrer"
          style={{ color: "#38A169", textDecoration: "none", marginRight: "15px" }}
        >
          GitHub
        </a>
        💼{" "}
        <a
          href="https://linkedin.com/in/akalya-r-7a4a0232b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
          target="_blank"
          rel="noreferrer"
          style={{ color: "#E53E3E", textDecoration: "none" }}
        >
          LinkedIn
        </a>
      </p>
      <a
        href={cv}
        download="Akalya_R_CV.pdf"
        style={{
          display: "inline-block",
          padding: "10px 18px",
          backgroundColor: "#38A169",
          color: "#fff",
          textDecoration: "none",
          borderRadius: "6px",
          fontWeight: "bold",
        }}
      >
        📄 Download Resume
      </a>

    </section>
  );
}

export default Contact;
