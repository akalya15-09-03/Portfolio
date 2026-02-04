import React, { useState } from "react";
import c1 from "../assets/c1.jpg";
import c2 from "../assets/c2.jpg";
import c3 from "../assets/c3.jpg";
import c6 from "../assets/c6.jpg";

function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  const certificates = [
    {
      title: "Design & Implementation of Human-Computer Interfaces",
      platform: "NPTEL",
      image: c1,
    },
    {
      title: "Oracle Cloud Infrastructure Architect Associate",
      platform: "Oracle",
      image: c2,
    },
    {
      title: "Oracle Cloud Infrastructure Foundations Associate",
      platform: "Oracle",
      image: c3,
    },
    {
      title: "Internship in Next Generation Data Networking",
      platform: "BSNL",
      image: c6,
    },
  ];
  if (selectedCert) {
    return (
      <section style={{ padding: "40px", textAlign: "center" }}>
        <h2>{selectedCert.title}</h2>
        <p>{selectedCert.platform}</p>

        <img
          src={selectedCert.image}
          alt="Certificate"
          style={{
            width: "100%",
            maxWidth: "800px",
            marginTop: "20px",
            borderRadius: "10px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          }}
        />

        <br />

        <button
          onClick={() => setSelectedCert(null)}
          style={{
            marginTop: "25px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            padding: "8px 16px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          ⬅ Back to Certificates
        </button>
      </section>
    );
  }


  return (
    <section style={{ padding: "40px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        Certificates
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {certificates.map((cert, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              backgroundColor: "#fff",
            }}
          >
            <img
              src={cert.image}
              alt={cert.title}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
              }}
            />

            <div style={{ padding: "15px", textAlign: "center" }}>
              <h4>{cert.title}</h4>
              <p style={{ color: "#666" }}>{cert.platform}</p>

              <button
                onClick={() => setSelectedCert(cert)}
                style={{
                  backgroundColor: "#007bff",
                  color: "#fff",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                View Certificate
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certificates;
