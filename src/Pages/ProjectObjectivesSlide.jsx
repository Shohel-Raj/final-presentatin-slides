import React from "react";

const ProjectObjectivesSlide = () => {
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
          display: flex;
          flex-direction: column;
          align-items: center;
          background-color: #0f172a;
          overflow: hidden;
          padding: 15px 60px 20px;
          box-sizing: border-box;
        }

        .bg-circle-1 {
          position: absolute;
          top: -100px;
          left: -100px;
          width: 500px;
          height: 500px;
          background-color: #1e3a8a;
          border-radius: 50%;
          opacity: 0.3;
          z-index: 0;
        }

        .bg-circle-2 {
          position: absolute;
          bottom: -150px;
          right: -100px;
          width: 600px;
          height: 600px;
          background-color: #312e81;
          border-radius: 50%;
          opacity: 0.3;
          z-index: 0;
        }

        .header-section {
          z-index: 10;
          text-align: center;
          margin-bottom: 20px;
        }

        .section-title {
          font-family: 'Poppins', sans-serif;
          font-size: 42px;
          font-weight: 700;
          margin-bottom: 10px;
          color: #f8fafc;
        }

        .section-subtitle {
          font-size: 18px;
          color: #94a3b8;
          max-width: 700px;
          margin: 0 auto;
        }

        .highlight-line {
          width: 80px;
          height: 4px;
          background-color: #3b82f6;
          margin: 16px auto 0;
          border-radius: 2px;
        }

        .objectives-grid {
          z-index: 10;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 24px;
          width: 100%;
          max-width: 1100px;
        }

        .objective-card {
          background-color: rgba(30, 41, 59, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          padding: 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          width: 300px;
          transition: transform 0.3s ease, background-color 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .objective-card:hover {
          transform: translateY(-5px);
          background-color: rgba(30, 41, 59, 0.9);
          border-color: rgba(59, 130, 246, 0.4);
        }

        .icon-wrapper {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          font-size: 28px;
        }

        .card-blue .icon-wrapper {
          background-color: rgba(59, 130, 246, 0.15);
          color: #60a5fa;
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        .card-green .icon-wrapper {
          background-color: rgba(16, 185, 129, 0.15);
          color: #34d399;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .card-purple .icon-wrapper {
          background-color: rgba(139, 92, 246, 0.15);
          color: #a78bfa;
          border: 1px solid rgba(139, 92, 246, 0.2);
        }

        .card-red .icon-wrapper {
          background-color: rgba(244, 63, 94, 0.15);
          color: #fb7185;
          border: 1px solid rgba(244, 63, 94, 0.2);
        }

        .card-orange .icon-wrapper {
          background-color: rgba(249, 115, 22, 0.15);
          color: #fb923c;
          border: 1px solid rgba(249, 115, 22, 0.2);
        }

        .card-title {
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 18px;
          margin-bottom: 8px;
          color: #e2e8f0;
        }

        .card-desc {
          font-size: 14px;
          color: #94a3b8;
          line-height: 1.5;
        }

        .card-top-bar {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
        }

        .card-blue .card-top-bar { background-color: #3b82f6; }
        .card-green .card-top-bar { background-color: #10b981; }
        .card-purple .card-top-bar { background-color: #8b5cf6; }
        .card-red .card-top-bar { background-color: #f43f5e; }
        .card-orange .card-top-bar { background-color: #f97316; }
      `}</style>

      <section className="active">
        <div className="slide-container">
          {/* Background */}
          <div className="bg-circle-1" />
          <div className="bg-circle-2" />

          {/* Header */}
          <div className="header-section">
            <h1 className="section-title">Project Objectives</h1>
            <p className="section-subtitle">
              Our primary goals for developing the CBPI BOOKTRACK system to modernize library operations.
            </p>
            <div className="highlight-line" />
          </div>

          {/* Objectives */}
          <div className="objectives-grid">
            <div className="objective-card card-blue">
              <div className="card-top-bar" />
              <div className="icon-wrapper">
                <i className="fas fa-robot" />
              </div>
              <h3 className="card-title">Automate Operations</h3>
              <p className="card-desc">
                Streamline book tracking, inventory management, and lending processes digitally.
              </p>
            </div>

            <div className="objective-card card-green">
              <div className="card-top-bar" />
              <div className="icon-wrapper">
                <i className="fas fa-hand-holding-dollar" />
              </div>
              <h3 className="card-title">Reduce Manual Work</h3>
              <p className="card-desc">
                Minimize paperwork errors and manual record-keeping to save time and resources.
              </p>
            </div>

            <div className="objective-card card-purple">
              <div className="card-top-bar" />
              <div className="icon-wrapper">
                <i className="fas fa-users-gear" />
              </div>
              <h3 className="card-title">Role-Based Access</h3>
              <p className="card-desc">
                Provide distinct dashboards for Admins, Teachers, and Student members.
              </p>
            </div>

            <div className="objective-card card-red">
              <div className="card-top-bar" />
              <div className="icon-wrapper">
                <i className="fas fa-shield-halved" />
              </div>
              <h3 className="card-title">Secure Authentication</h3>
              <p className="card-desc">
                Ensure data integrity and protected login access.
              </p>
            </div>

            <div className="objective-card card-orange">
              <div className="card-top-bar" />
              <div className="icon-wrapper">
                <i className="fas fa-wand-magic-sparkles" />
              </div>
              <h3 className="card-title">Modern Experience</h3>
              <p className="card-desc">
                User-friendly UI with responsive design and smooth animations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectObjectivesSlide;
