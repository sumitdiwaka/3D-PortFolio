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
                <h4>Full Stack Developer Trainee</h4>
                <h5>Cadera Infotech</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building and maintaining full-stack web apps with React.js,
              Node.js, Express.js and MongoDB — including a College Predictor
              platform, with responsive UIs, REST API integration, and
              database-backed CRUD workflows.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>Global Next Consulting India Pvt. Ltd</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Engineered and deployed a full-stack MERN live project,
              implementing RESTful APIs for data management and a responsive
              user interface through instructor-led sessions and industrial
              workshops.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Backend Engineer Intern</h4>
                <h5>DRDO, Metcalfe House</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Architected a full-stack app that converts PDFs and Word files
              into strict IEEE format, using Phi-3:mini via Ollama for
              document parsing and a Python + LaTeX backend for compliant PDF
              generation.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Web Development</h4>
                <h5>Coding Blocks</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Completed an intensive MERN stack program, building scalable
              web apps with authentication, REST APIs, and responsive UIs
              following industry best practices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
