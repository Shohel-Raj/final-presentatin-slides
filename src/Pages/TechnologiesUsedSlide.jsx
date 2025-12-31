import React from "react";

const TechnologiesUsedSlide = () => {
  return (
    <>
      {/* Slide Styles */}
      <style>{`
        html, body {
          height: 100%;
          margin: 0;
        }

        section {
          display: none;
          height: 100vh;
          width: 100vw;
          opacity: 0;
          transition: opacity 0.5s ease;
        }

        section.active {
          display: flex;
          opacity: 1;
        }

        .slide-container { 
          width: 100%; 
          height: 100%; 
          position: relative; 
          background-color: #0f172a; 
          overflow: hidden; 
          display: flex; 
          flex-direction: column; 
          align-items: center; 
          padding: 50px 80px; 
          box-sizing: border-box; 
        }

        .bg-gradient-orb-1 { 
          position: absolute; 
          top: -150px; 
          right: -100px; 
          width: 600px; 
          height: 600px; 
          background: radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(15,23,42,0) 70%); 
          border-radius: 50%; 
          z-index: 0; 
        }

        .bg-gradient-orb-2 { 
          position: absolute; 
          bottom: -200px; 
          left: -100px; 
          width: 700px; 
          height: 700px; 
          background: radial-gradient(circle, rgba(139,92,246,0.1) 0%, rgba(15,23,42,0) 70%); 
          border-radius: 50%; 
          z-index: 0; 
        }

        .header { 
          text-align: center; 
          margin-bottom: 50px; 
          z-index: 10; 
          width: 100%;
        }

        .title { 
          font-family: 'Poppins', sans-serif; 
          font-size: 42px; 
          font-weight: 700; 
          color: #f8fafc; 
          margin-bottom: 12px; 
        }

        .subtitle { 
          font-size: 18px; 
          color: #94a3b8; 
          max-width: 700px; 
          margin: 0 auto; 
          line-height: 1.5;
        }

        .highlight-bar { 
          width: 80px; 
          height: 4px; 
          background-color: #3b82f6; 
          margin: 16px auto 0; 
          border-radius: 2px; 
        }

        .tech-grid { 
          display: grid; 
          grid-template-columns: repeat(3, 1fr); 
          gap: 24px; 
          width: 100%; 
          max-width: 1150px; 
          z-index: 10; 
        }

        .tech-card {
          background-color: rgba(30,41,59,0.4);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 24px;
          display: flex;
          gap: 20px;
          transition: all 0.3s ease;
        }

        .tech-card:hover {
          background-color: rgba(30,41,59,0.8);
          transform: translateY(-5px);
          box-shadow: 0 20px 25px -5px rgba(0,0,0,0.2);
        }

        .icon-box {
          width: 60px;
          height: 60px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 32px;
          background-color: rgba(15,23,42,0.5);
          border: 1px solid rgba(255,255,255,0.05);
        }

        .card-content {
          display: flex;
          flex-direction: column;
        }

        .tech-name {
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 20px;
          color: white;
          margin-bottom: 4px;
        }

        .tech-role {
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          padding: 4px 8px;
          border-radius: 4px;
          width: fit-content;
          margin-bottom: 8px;
        }

        .tech-desc {
          font-size: 13px;
          color: #94a3b8;
          line-height: 1.5;
        }

        .mongo-icon { color: #47A248; }
        .mongo-role { background-color: rgba(71,162,72,0.2); color: #86efac; }

        .express-icon { color: white; }
        .express-role { background-color: rgba(255,255,255,0.1); color: #e2e8f0; }

        .react-icon { color: #61DAFB; }
        .react-role { background-color: rgba(97,218,251,0.2); color: #93c5fd; }

        .node-icon { color: #339933; }
        .node-role { background-color: rgba(51,153,51,0.2); color: #86efac; }

        .firebase-icon { color: #FFCA28; }
        .firebase-role { background-color: rgba(255,202,40,0.2); color: #fde047; }

        .framer-icon { color: #db2777; }
        .framer-role { background-color: rgba(219,39,119,0.2); color: #f9a8d4; }
      `}</style>

      <section className="active">
        <div className="slide-container">
          {/* Background */}
          <div className="bg-gradient-orb-1" />
          <div className="bg-gradient-orb-2" />

          {/* Header */}
          <div className="header">
            <h1 className="title">Technologies Used</h1>
            <p className="subtitle">
              Built with a robust, modern stack ensuring scalability, performance, and a seamless user experience.
            </p>
            <div className="highlight-bar" />
          </div>

          {/* Grid */}
          <div className="tech-grid">
            <TechCard
              icon="devicon-mongodb-plain mongo-icon"
              name="MongoDB"
              role="Database"
              roleClass="mongo-role"
              desc="A NoSQL database used for storing flexible and scalable data."
            />

            <TechCard
              icon="devicon-express-original express-icon"
              name="Express.js"
              role="Backend API"
              roleClass="express-role"
              desc="A minimal Node.js framework for building robust APIs."
            />

            <TechCard
              icon="devicon-react-original react-icon"
              name="React.js"
              role="Frontend UI"
              roleClass="react-role"
              desc="A JavaScript library for building reusable UI components."
            />

            <TechCard
              icon="devicon-nodejs-plain node-icon"
              name="Node.js"
              role="Server Logic"
              roleClass="node-role"
              desc="A runtime environment for executing server-side JavaScript."
            />

            <TechCard
              icon="devicon-firebase-plain firebase-icon"
              name="Firebase"
              role="Auth & Security"
              roleClass="firebase-role"
              desc="Provides secure authentication and real-time services."
            />

            <TechCard
              icon="fas fa-bezier-curve framer-icon"
              name="Framer Motion"
              role="UI Animation"
              roleClass="framer-role"
              desc="Adds smooth, production-ready animations to React apps."
            />
          </div>
        </div>
      </section>
    </>
  );
};

const TechCard = ({ icon, name, role, roleClass, desc }) => (
  <div className="tech-card">
    <div className="icon-box">
      <i className={icon}></i>
    </div>
    <div className="card-content">
      <p className="tech-name">{name}</p>
      <span className={`tech-role ${roleClass}`}>{role}</span>
      <p className="tech-desc">{desc}</p>
    </div>
  </div>
);

export default TechnologiesUsedSlide;
