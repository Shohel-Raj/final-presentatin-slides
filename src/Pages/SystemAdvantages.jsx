import React from 'react';

const SystemAdvantages = () => {
  return (
    <div className="slide-container">
      {/* Background Blobs */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="content-wrapper">
        {/* Left Column */}
        <div className="left-column">
          <div className="header-group">
            <span className="role-tag">Why Choose Us?</span>
            <h1 className="page-title">Advantages of the System</h1>
            <p className="page-description">
              Transitioning from manual to digital management brings immediate benefits to efficiency and reliability.
            </p>
          </div>

          {/* Abstract "Efficiency" Graphic */}
          <div className="efficiency-graphic">
            <div className="chart-bar bar-1"></div>
            <div className="chart-bar bar-2"></div>
            <div className="chart-bar bar-3"></div>
            <div className="growth-arrow">
              <div className="arrow-line"></div>
              <i className="fas fa-rocket rocket-icon"></i>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="right-column">
          <div className="benefits-grid">
            {/* Benefit 1 */}
            <div className="benefit-card">
              <div className="icon-wrapper icon-blue">
                <i className="fas fa-clock"></i>
              </div>
              <div className="text-content">
                <h3>Saves Time</h3>
                <p>Automates borrowing and return processes, reducing wait times and manual data entry.</p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="benefit-card">
              <div className="icon-wrapper icon-purple">
                <i className="fas fa-server"></i>
              </div>
              <div className="text-content">
                <h3>Centralized Data</h3>
                <p>All library records are stored in a unified MongoDB database, eliminating duplicate files.</p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="benefit-card">
              <div className="icon-wrapper icon-amber">
                <i className="fas fa-shield-halved"></i>
              </div>
              <div className="text-content">
                <h3>Secure &amp; Scalable</h3>
                <p>Built with MERN architecture to handle growing data securely with Firebase Auth.</p>
              </div>
            </div>

            {/* Benefit 4 */}
            <div className="benefit-card">
              <div className="icon-wrapper icon-green">
                <i className="fas fa-list-check"></i>
              </div>
              <div className="text-content">
                <h3>Transparent Workflows</h3>
                <p>Clear tracking of every book transaction ensures accountability and reduces loss.</p>
              </div>
            </div>

            {/* Benefit 5 (Wide) */}
            <div className="benefit-card wide">
              <div className="icon-wrapper icon-cyan">
                <i className="fas fa-universal-access"></i>
              </div>
              <div className="text-content">
                <h3>Easy Accessibility</h3>
                <p>Students and teachers can access the library system from any device, anywhere on campus, making resources more available than ever.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          .slide-container {
            width: 100%;
            height: 100%;
            position: relative;
            background-color: #0f172a;
            overflow: hidden;
            display: flex;
          }

          /* Background Effects */
          .bg-blob {
            position: absolute;
            border-radius: 50%;
            filter: blur(80px);
            opacity: 0.15;
            z-index: 0;
          }
          .blob-1 {
            top: -150px;
            right: -100px;
            width: 700px;
            height: 700px;
            background-color: #10b981;
          }
          .blob-2 {
            bottom: -150px;
            left: -100px;
            width: 600px;
            height: 600px;
            background-color: #3b82f6;
          }

          /* Layout */
          .content-wrapper {
            display: flex;
            width: 100%;
            height: 100%;
            z-index: 10;
            padding: 60px 80px;
            gap: 60px;
          }

          /* Left Column: Header & Visual */
          .left-column {
            flex: 0 0 35%;
            display: flex;
            flex-direction: column;
            justify-content: center;
          }

          /* Right Column: Grid Content */
          .right-column {
            flex: 1;
            display: flex;
            align-items: center;
          }

          /* Typography */
          .role-tag {
            display: inline-block;
            background-color: rgba(16, 185, 129, 0.15);
            color: #34d399;
            font-size: 14px;
            font-weight: 600;
            padding: 6px 16px;
            border-radius: 20px;
            margin-bottom: 20px;
            border: 1px solid rgba(16, 185, 129, 0.3);
            letter-spacing: 1px;
            text-transform: uppercase;
            width: fit-content;
          }

          .page-title {
            font-family: 'Poppins', sans-serif;
            font-size: 48px;
            font-weight: 700;
            margin: 0 0 20px 0;
            color: white;
            line-height: 1.1;
          }

          .page-description {
            font-size: 18px;
            color: #94a3b8;
            line-height: 1.6;
            margin-bottom: 40px;
          }

          /* Visual Graphic on Left */
          .efficiency-graphic {
            position: relative;
            width: 100%;
            height: 300px;
            margin-top: 20px;
          }

          .chart-bar {
            position: absolute;
            bottom: 0;
            width: 60px;
            border-radius: 8px 8px 0 0;
            background-color: rgba(30, 41, 59, 0.8);
            border: 1px solid rgba(255,255,255,0.1);
            transition: height 1s ease;
          }

          .bar-1 { left: 0; height: 40%; background-color: rgba(59, 130, 246, 0.3); border-color: rgba(59, 130, 246, 0.5); }
          .bar-2 { left: 80px; height: 60%; background-color: rgba(16, 185, 129, 0.3); border-color: rgba(16, 185, 129, 0.5); }
          .bar-3 { left: 160px; height: 85%; background-color: rgba(245, 158, 11, 0.3); border-color: rgba(245, 158, 11, 0.5); }
          
          /* Floating "Rocket" or Arrow */
          .growth-arrow {
            position: absolute;
            bottom: 20px;
            left: 20px;
            width: 250px;
            height: 250px;
            pointer-events: none;
          }
          
          .arrow-line {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 2px;
            height: 0;
            background-color: #ffffff;
            transform: rotate(45deg);
            transform-origin: bottom left;
            animation: grow-line 2s forwards;
            box-shadow: 0 0 10px #ffffff;
          }

          @keyframes grow-line {
            to { height: 350px; }
          }

          .rocket-icon {
            position: absolute;
            font-size: 40px;
            color: #10b981;
            filter: drop-shadow(0 0 10px rgba(16, 185, 129, 0.5));
            animation: fly-rocket 2s forwards;
            top: 250px;
            left: 0;
          }

          @keyframes fly-rocket {
            to { 
                top: 0; 
                left: 250px; 
            }
          }

          /* Benefits Grid */
          .benefits-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
            width: 100%;
          }

          .benefit-card {
            background-color: rgba(30, 41, 59, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.05);
            padding: 24px;
            border-radius: 16px;
            display: flex;
            align-items: flex-start;
            gap: 20px;
            transition: all 0.3s ease;
          }

          .benefit-card.wide {
            grid-column: span 2;
          }

          .benefit-card:hover {
            background-color: rgba(30, 41, 59, 0.9);
            transform: translateY(-5px);
            border-color: rgba(255, 255, 255, 0.1);
            box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
          }

          .icon-wrapper {
            width: 50px;
            height: 50px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            flex-shrink: 0;
          }

          .text-content h3 {
            font-family: 'Poppins', sans-serif;
            font-size: 18px;
            font-weight: 600;
            color: #f8fafc;
            margin: 0 0 6px 0;
          }

          .text-content p {
            font-size: 14px;
            color: #94a3b8;
            margin: 0;
            line-height: 1.4;
          }

          /* Icon Colors */
          .icon-blue {
            background-color: rgba(59, 130, 246, 0.15);
            color: #60a5fa;
            border: 1px solid rgba(59, 130, 246, 0.2);
          }
          .icon-green {
            background-color: rgba(16, 185, 129, 0.15);
            color: #34d399;
            border: 1px solid rgba(16, 185, 129, 0.2);
          }
          .icon-purple {
            background-color: rgba(139, 92, 246, 0.15);
            color: #a78bfa;
            border: 1px solid rgba(139, 92, 246, 0.2);
          }
          .icon-amber {
            background-color: rgba(245, 158, 11, 0.15);
            color: #fbbf24;
            border: 1px solid rgba(245, 158, 11, 0.2);
          }
          .icon-cyan {
            background-color: rgba(6, 182, 212, 0.15);
            color: #22d3ee;
            border: 1px solid rgba(6, 182, 212, 0.2);
          }

          html, body { height: 100%; margin: 0; }
        `}
      </style>
    </div>
  );
};

export default SystemAdvantages;