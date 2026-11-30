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

          {/* Thermal Engineers — latest */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer Intern</h4>
                <h5>Thermal Engineers and Insulator Pvt. Ltd.</h5>
              </div>
              <h3>OCT 2025 – NOV 2025</h3>
            </div>
            <p>
              Developing the Setu AI cross-platform mobile app (Android & iOS)
              using Ionic Framework and Capacitor with a Supabase (PostgreSQL)
              backend. Built an in-app and push notification system via Firebase
              Cloud Messaging, a Super Admin dashboard for revenue/payment
              analytics, and the Setu AI company website.
            </p>
          </div>

          {/* Cadera Infotech — ends Sept 2025 */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>Cadera Infotech Private Limited</h5>
              </div>
              <h3>SEPT 2025</h3>
            </div>
            <p>
              Developed and maintained responsive web pages and reusable UI
              components for an ed-tech platform using React.js, JavaScript,
              HTML, CSS, and Tailwind CSS. Integrated REST APIs, contributed to
              Node.js/Express.js backend APIs, and optimized responsiveness
              across mobile, tablet, and desktop.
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
              into strict IEEE format, using Phi-3:mini via Ollama for document
              parsing and a Python + LaTeX backend for compliant PDF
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
              Completed an intensive MERN stack program, building scalable web
              apps with authentication, REST APIs, and responsive UIs following
              industry best practices.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
