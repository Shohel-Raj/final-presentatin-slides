import React from "react";

const TitleSlide = () => {
  return (
    <>
      {/* Inline styles (same as your <style> tag) */}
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
          justify-content: center;
          align-items: center;
          background-color: #0f172a;
          overflow: hidden;
        }

        .shape-1 {
          position: absolute;
          top: -100px;
          right: -100px;
          width: 500px;
          height: 500px;
          background-color: #1e3a8a;
          border-radius: 50%;
          opacity: 0.5;
          z-index: 0;
        }

        .shape-2 {
          position: absolute;
          bottom: -50px;
          left: -50px;
          width: 400px;
          height: 400px;
          background-color: #312e81;
          border-radius: 50%;
          opacity: 0.5;
          z-index: 0;
        }

        .shape-3 {
          position: absolute;
          top: 20%;
          left: 20%;
          width: 20px;
          height: 20px;
          background-color: #3b82f6;
          border-radius: 50%;
          opacity: 0.8;
        }

        .shape-4 {
          position: absolute;
          bottom: 30%;
          right: 25%;
          width: 15px;
          height: 15px;
          background-color: #8b5cf6;
          border-radius: 50%;
          opacity: 0.8;
        }

        .content-wrapper {
          z-index: 10;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }

        .logo-container {
          width: 100px;
          height: 100px;
          background-color: rgba(255,255,255,0.1);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          border: 1px solid rgba(255,255,255,0.2);
        }

        .title {
          font-family: 'Poppins', sans-serif;
          font-weight: 700;
          font-size: 64px;
          line-height: 1.1;
          color: white;
          letter-spacing: -1px;
        }

        .subtitle {
          font-family: 'Poppins', sans-serif;
          font-size: 28px;
          color: #94a3b8;
        }

        .tech-badge {
          background-color: rgba(59,130,246,0.1);
          border: 1px solid #3b82f6;
          padding: 8px 24px;
          border-radius: 999px;
          color: #60a5fa;
          font-family: 'Roboto Mono', monospace;
          font-size: 16px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .stack-icons {
          display: flex;
          gap: 40px;
          margin-top: 40px;
        }

        .stack-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          color: #cbd5e1;
        }

        .stack-icon {
          font-size: 48px;
        }

        .footer-info {
          position: absolute;
          bottom: 40px;
          width: 100%;
          display: flex;
          justify-content: space-between;
          padding: 0 60px;
          font-size: 14px;
          color: #64748b;
          border-top: 1px solid rgba(255,255,255,0.05);
          padding-top: 20px;
        }

        .highlight-text {
          color: #3b82f6;
        }
      `}</style>

      <section className="active">
        <div className="slide-container">
          {/* Background Shapes */}
          <div className="shape-1" />
          <div className="shape-2" />
          <div className="shape-3" />
          <div className="shape-4" />

          <div className="content-wrapper">
            {/* Icon */}
            <div className="logo-container">
              <i className="fas fa-book-reader text-5xl text-blue-400" />
            </div>

            {/* Title */}
            <div>
              <h1 className="title">
                CBPI <span className="highlight-text">BOOKTRACK</span>
              </h1>
              <p className="subtitle mt-2">
                A Smart Library Management System
              </p>
            </div>

            {/* Tech Badge */}
            <div className="tech-badge">
              <i className="fas fa-layer-group" />
              <span>Powered by MERN Stack</span>
            </div>

            {/* Stack Icons */}
            <div className="stack-icons">
              <div className="stack-item">
                <i className="devicon-mongodb-plain stack-icon text-green-500" />
                <p className="text-xs opacity-70">MongoDB</p>
              </div>
              <div className="stack-item">
                <i className="devicon-express-original stack-icon text-white" />
                <p className="text-xs opacity-70">Express</p>
              </div>
              <div className="stack-item">
                <i className="devicon-react-original stack-icon text-blue-400" />
                <p className="text-xs opacity-70">React</p>
              </div>
              <div className="stack-item">
                <i className="devicon-nodejs-plain stack-icon text-green-600" />
                <p className="text-xs opacity-70">Node.js</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="footer-info">
            <div>
              <p className="font-semibold text-white">Presented by</p>
              <p>Team Alpha</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-white">Institute</p>
              <p>Cox's Bazar Polytechnic Institute</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TitleSlide;
