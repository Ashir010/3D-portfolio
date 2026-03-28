import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech Student</h4>
                <h5>Computer Science</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently pursuing B.Tech in Computer Science, building a strong
              foundation in software development, problem solving, and modern
              technologies through coursework and practical projects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>NHPC</h4>
                <h5>Internship · Faridabad</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Completed an internship at NHPC, Faridabad in 2025, where I worked
              on practical software tasks, supported internal project workflows,
              and improved my skills in development, debugging, and teamwork in a
              professional environment.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>NGO Intern</h4>
                <h5>Summer Internship</h5>
              </div>
              <h3>Summer Break</h3>
            </div>
            <p>
              During my summer break, I interned with an NGO and supported
              community-focused initiatives. I helped with outreach activities,
              coordinated small events, and contributed to digital and operational
              tasks, which strengthened my communication, teamwork, and
              problem-solving skills.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
