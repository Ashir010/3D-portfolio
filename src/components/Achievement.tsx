import { MdArrowOutward } from "react-icons/md";
import "./styles/Achievement.css";

const certificates = [
  {
    title: "Hack KRMU 5.0 - Certificate of Participation",
    issuer: "K.R. Mangalam University, Gurugram",
    date: "18-20 February 2026",
    credentialId: "HK-033",
    image: "/images/hackrmu-certificate.jpeg",
    link: "/images/hackrmu-certificate.jpeg",
  },
  {
    title: "Hackverse 2025 - Certificate of Participation",
    issuer: "IILM University, Gurugram",
    date: "9 April 2025",
    credentialId: "Hackverse 2025",
    image: "/images/iilm-hackathon-certificate.jpeg",
    link: "/images/iilm-hackathon-certificate.jpeg",
  },
  {
    title: "Convolutional Neural Networks for Sentiment Analysis on Weibo Data",
    issuer: "Research Paper / Academic Work",
    date: "2026",
    credentialId: "Publication",
    link: "/certificates/weibo-sentiment-analysis.pdf",
  },
];

const Achievement = () => {
  return (
    <section className="achievement-section" id="achievement">
      <div className="achievement-container section-container">
        <h2>
          My <span>Achievements</span>
        </h2>
        <p className="achievement-subtitle">
          Certificates and milestones that reflect my learning journey.
        </p>

        <div className="achievement-grid">
          {certificates.map((certificate, index) => (
            <article className="achievement-card" key={index}>
              {certificate.image ? (
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className="achievement-image"
                  loading="lazy"
                />
              ) : (
                <div className="achievement-file-tag">PDF Document</div>
              )}
              <h3>{certificate.title}</h3>
              <p>{certificate.issuer}</p>
              <div className="achievement-meta">
                <span>{certificate.date}</span>
                <span>{certificate.credentialId}</span>
              </div>
              <a
                href={certificate.link}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                className="achievement-link"
              >
                View Certificate <MdArrowOutward />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievement;
