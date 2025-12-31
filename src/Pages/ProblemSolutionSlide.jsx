import React from "react";

const ProblemSolutionSlide = () => {
  return (
    <>
      {/* Slide styles */}
      <style>{`
        html,
        body {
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
            background-color: #0f172a;
            overflow: hidden;
        }

        /* Split Layout */
        .left-panel {
            flex: 1;
            background-color: #1e293b; /* Slate 800 */
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 60px;
            position: relative;
            border-right: 1px solid rgba(255,255,255,0.05);
        }

        .right-panel {
            flex: 1;
            background-color: #0f172a; /* Slate 900 */
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 60px;
            position: relative;
        }

        /* Decorative arrow */
        .arrow-divider {
            position: absolute;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            background-color: #3b82f6;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 20;
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.4);
            border: 4px solid #0f172a;
        }

        /* Typography */
        h2 {
            font-family: 'Poppins', sans-serif;
            font-weight: 700;
            font-size: 36px;
            margin-bottom: 30px;
            display: flex;
            align-items: center;
            gap: 16px;
        }

        .problem-title {
            color: #ef4444; /* Red 500 */
        }

        .solution-title {
            color: #10b981; /* Emerald 500 */
        }

        /* List Items */
        .list-container {
            display: flex;
            flex-direction: column;
            gap: 24px;
        }

        .list-item {
            display: flex;
            align-items: flex-start;
            gap: 16px;
            background-color: rgba(255,255,255,0.03);
            padding: 20px;
            border-radius: 12px;
            border: 1px solid rgba(255,255,255,0.05);
            transition: transform 0.2s;
        }

        .list-item:hover {
            transform: translateX(5px);
            background-color: rgba(255,255,255,0.05);
        }

        .item-icon {
            font-size: 24px;
            flex-shrink: 0;
            margin-top: 2px;
        }

        .problem-icon {
            color: #f87171; /* Red 400 */
        }

        .solution-icon {
            color: #34d399; /* Emerald 400 */
        }

        .item-content h3 {
            font-family: 'Poppins', sans-serif;
            font-weight: 600;
            font-size: 18px;
            margin: 0 0 4px 0;
            color: #e2e8f0;
        }

        .item-content p {
            font-size: 14px;
            color: #94a3b8;
            margin: 0;
            line-height: 1.4;
        }

        /* Decorative background shapes */
        .bg-shape-left {
            position: absolute;
            bottom: -100px;
            left: -100px;
            width: 400px;
            height: 400px;
            background-color: rgba(239, 68, 68, 0.05);
            border-radius: 50%;
            pointer-events: none;
        }

        .bg-shape-right {
            position: absolute;
            top: -100px;
            right: -100px;
            width: 400px;
            height: 400px;
            background-color: rgba(16, 185, 129, 0.05);
            border-radius: 50%;
            pointer-events: none;
        }
        
        /* Top badge */
        .slide-badge {
            position: absolute;
            top: 40px;
            left: 50%;
            transform: translateX(-50%);
            background-color: rgba(255,255,255,0.1);
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 14px;
            color: #cbd5e1;
            z-index: 10;
            backdrop-filter: blur(4px);
            border: 1px solid rgba(255,255,255,0.1);
        }

      `}</style>

      <section className="active">
        <div className="slide-container">
          {/* Badge */}
          <div className="slide-badge">Project Context</div>

          {/* Arrow */}
          <div className="arrow-divider">
            <i className="fas fa-arrow-right text-white text-xl"></i>
          </div>

          {/* Problem */}
          <div className="left-panel">
            <div className="bg-shape-left" />
            <h2 className="problem-title">
              <i className="fas fa-triangle-exclamation" />
              Current Challenges
            </h2>

            <div className="list-container">
              <div className="list-item">
                <i className="fas fa-pen-to-square item-icon problem-icon" />
                <div className="item-content">
                  <h3>Manual Processing</h3>
                  <p>Traditional book tracking and borrowing is done manually, leading to inefficiency.</p>
                </div>
              </div>

              <div className="list-item">
                <i className="fas fa-file-circle-xmark item-icon problem-icon" />
                <div className="item-content">
                  <h3>Data Loss Risks</h3>
                  <p>Paper-based records are prone to damage or loss.</p>
                </div>
              </div>

              <div className="list-item">
                <i className="fas fa-eye-slash item-icon problem-icon" />
                <div className="item-content">
                  <h3>Lack of Transparency</h3>
                  <p>No real-time book availability or due date tracking.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Solution */}
          <div className="right-panel">
            <div className="bg-shape-right" />
            <h2 className="solution-title">
              <i className="fas fa-lightbulb" />
              CBPI BOOKTRACK
            </h2>

            <div className="list-container">
              <div
                className="list-item"
                style={{
                  borderColor: "rgba(16,185,129,0.2)",
                  backgroundColor: "rgba(16,185,129,0.05)",
                }}
              >
                <i className="fas fa-laptop-code item-icon solution-icon" />
                <div className="item-content">
                  <h3>Digital Automation</h3>
                  <p>Modern, fully digital library operations.</p>
                </div>
              </div>

              <div
                className="list-item"
                style={{
                  borderColor: "rgba(16,185,129,0.2)",
                  backgroundColor: "rgba(16,185,129,0.05)",
                }}
              >
                <i className="fas fa-shield-halved item-icon solution-icon" />
                <div className="item-content">
                  <h3>Secure & Reliable</h3>
                  <p>Role-based access and secure database storage.</p>
                </div>
              </div>

              <div
                className="list-item"
                style={{
                  borderColor: "rgba(16,185,129,0.2)",
                  backgroundColor: "rgba(16,185,129,0.05)",
                }}
              >
                <i className="fas fa-bolt item-icon solution-icon" />
                <div className="item-content">
                  <h3>Streamlined Operations</h3>
                  <p>Faster borrowing, returns, and tracking.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProblemSolutionSlide;
