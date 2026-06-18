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
                <h4>Full-Stack Developer & IT Consultant</h4>
                <h5>Freelance / Remote — Lahore, PK</h5>
              </div>
              <h3>2023 - Pres.</h3>
            </div>
            <p>
              Built and deployed 4+ production applications on Kubernetes (GKE) with zero-downtime rolling updates. Developed FlowForge AI Support multi-channel chatbot and automated business pipelines using n8n and Python, reducing overhead by 70%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Full-Stack Developer</h4>
                <h5>GIAIC — Lahore, PK</h5>
              </div>
              <h3>2024 - Pres.</h3>
            </div>
            <p>
              Applied Spec-Driven Development (SpecKitPlus) methodology to eliminate requirement ambiguity. Built AI-powered learning platforms using Next.js 15, TypeScript, and OpenAI Agents SDK with adaptive prompt engineering.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Automation Developer</h4>
                <h5>GIAIC Hackathon 0 — Lahore, PK</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Built an end-to-end AI automation system using n8n, OpenAI GPT-4, Gemini API, and Puppeteer. Designed modular pipeline architecture and delivered a live working demo in under 48 hours as the hackathon's first submission.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
