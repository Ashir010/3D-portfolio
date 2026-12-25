import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward, MdArrowOutward } from "react-icons/md";

const projects = [
  {
    title: "ProMotion",
    category: "Creative Video-Production Agency Website",
    description:
      "A single-page agency showcase built around a scroll-driven stacked-card deck across 6 specialist teams (3D, SaaS motion, editing, podcasts, UGC, and on-site shoots), paired with a validated dynamic enquiry API.",
    tools:
      "Next.js 16, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Resend API",
    image: "/images/promotion-preview.svg",
    link: "https://github.com/Ashir010/PRO",
  },
  {
    title: "Internship Management Portal",
    category: "Java Desktop Application (MySQL Backed)",
    description:
      "A desktop portal for managing student internships end-to-end—covering internship listings, applications, resume uploads, daily logbooks, and status history with role-based login and BCrypt password hashing.",
    tools: "Java 17, Swing, FlatLaf UI, MySQL (JDBC), Maven, jBCrypt",
    image: "/images/internship-portal-preview.svg",
    link: "https://github.com/Ashir010/Java-Project",
  },
  {
    title: "AI Study Buddy (HackBMU 8.0)",
    category: "Full-Stack AI Learning Platform",
    description:
      "Built for HackBMU 8.0—turns uploaded PDF study notes into structured summaries, auto-generated MCQ quizzes, and a bilingual (English & Hinglish) AI tutor chat powered by a full-stack React + Express/Prisma backend.",
    tools: "React 18, Vite, PDF.js, Express 5, Prisma ORM, OpenAI API, Zod",
    image: "/images/ai-study-buddy-preview.svg",
    link: "https://github.com/Ashir010/HackBMU8.0",
  },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const hasMultiple = projects.length > 1;

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Projects</span>
        </h2>

        <div className="carousel-wrapper">
          {hasMultiple && (
            <>
              <button
                className="carousel-arrow carousel-arrow-left"
                onClick={goToPrev}
                aria-label="Previous project"
                data-cursor="disable"
              >
                <MdArrowBack />
              </button>
              <button
                className="carousel-arrow carousel-arrow-right"
                onClick={goToNext}
                aria-label="Next project"
                data-cursor="disable"
              >
                <MdArrowForward />
              </button>
            </>
          )}

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div className="carousel-slide" key={index}>
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">{project.category}</p>
                        {project.description && (
                          <p className="carousel-description">
                            {project.description}
                          </p>
                        )}
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="carousel-repo-link"
                            data-cursor="disable"
                          >
                            View Repository <MdArrowOutward />
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage
                        image={project.image}
                        alt={project.title}
                        link={project.link}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {hasMultiple && (
            <div className="carousel-dots">
              {projects.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-dot ${
                    index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to project ${index + 1}`}
                  data-cursor="disable"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Work;
