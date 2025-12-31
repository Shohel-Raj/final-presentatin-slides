import React from 'react';

const UIUX = () => {
  return (
    <div className="slide-container">
      {/* Background Effects */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="content-wrapper">
        {/* Left Panel: Content */}
        <div className="left-panel">
          <div className="header-section">
            <span className="role-tag">Design &amp; Interaction</span>
            <h1 className="page-title">UI &amp; User Experience</h1>
            <p className="page-subtitle">
              Crafting a seamless, engaging, and accessible interface for all users through modern web technologies.
            </p>
          </div>

          <div className="ux-features">
            {/* Feature 1 */}
            <div className="ux-card">
              <div className="ux-icon">
                <i className="fas fa-wand-magic-sparkles"></i>
              </div>
              <h3>Framer Motion</h3>
              <p>Implemented fluid animations and micro-interactions for a smooth, app-like feel without lag.</p>
            </div>

            {/* Feature 2 */}
            <div className="ux-card">
              <div className="ux-icon">
                <i className="fas fa-mobile-screen-button"></i>
              </div>
              <h3>Responsive Design</h3>
              <p>Fully optimized layouts that adapt perfectly across desktops, tablets, and mobile devices.</p>
            </div>

            {/* Feature 3 */}
            <div className="ux-card">
              <div className="ux-icon">
                <i className="fas fa-layer-group"></i>
              </div>
              <h3>Modern Layouts</h3>
              <p>Clean, card-based dashboard designs with intuitive navigation and visual hierarchy.</p>
            </div>

            {/* Feature 4 */}
            <div className="ux-card">
              <div className="ux-icon">
                <i className="fas fa-universal-access"></i>
              </div>
              <h3>Accessibility</h3>
              <p>High contrast colors, clear typography, and ARIA-friendly structures for inclusive access.</p>
            </div>
          </div>
        </div>

        {/* Right Panel: Visual */}
        <div className="right-panel">
          <div className="visual-container">
            {/* Desktop Mockup */}
            <div className="device-desktop">
              <div className="skeleton-header"></div>
              <div className="skeleton-nav">
                <div className="skeleton-nav-item"></div>
                <div className="skeleton-nav-item"></div>
                <div className="skeleton-nav-item"></div>
              </div>
              <div className="skeleton-grid">
                <div className="skeleton-card"></div>
                <div className="skeleton-card"></div>
                <div className="skeleton-card"></div>
                <div className="skeleton-card"></div>
                <div className="skeleton-card"></div>
                <div className="skeleton-card"></div>
              </div>
            </div>

            {/* Mobile Mockup */}
            <div className="device-mobile">
              <div className="mobile-header"></div>
              <div className="mobile-card"></div>
              <div className="mobile-card"></div>
              <div className="mobile-card"></div>
              <div className="mobile-card"></div>
            </div>

            {/* Framer Badge */}
            <div className="framer-badge">
              <i className="fas fa-bolt text-yellow-500"></i>
              <span>Motion Powered</span>
            </div>
          </div>
        </div>
      </div>

      <style>
        {`
          .slide-container {
            width: 100%;
            height: 100vh;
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
            top: -100px;
            left: -100px;
            width: 600px;
            height: 600px;
            background-color: #d946ef;
          }
          .blob-2 {
            bottom: -100px;
            right: -100px;
            width: 500px;
            height: 500px;
            background-color: #8b5cf6;
          }

          /* Layout Grid */
          .content-wrapper {
            display: flex;
            width: 100%;
            height: 100%;
            z-index: 10;
          }

          /* Left Panel - Content */
          .left-panel {
            flex: 0 0 50%;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding-left: 80px;
            padding-right: 40px;
          }

          /* Right Panel - Visual */
          .right-panel {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
          }

          /* Typography */
          .header-section {
            margin-bottom: 40px;
          }
          
          .role-tag {
            display: inline-block;
            background-color: rgba(217, 70, 239, 0.15);
            color: #e879f9;
            font-size: 14px;
            font-weight: 600;
            padding: 6px 16px;
            border-radius: 20px;
            margin-bottom: 16px;
            border: 1px solid rgba(217, 70, 239, 0.3);
            letter-spacing: 1px;
            text-transform: uppercase;
          }

          .page-title {
            font-family: 'Poppins', sans-serif;
            font-size: 48px;
            font-weight: 700;
            margin: 0;
            color: white;
            line-height: 1.1;
          }

          .page-subtitle {
            font-size: 18px;
            color: #94a3b8;
            margin-top: 12px;
            max-width: 600px;
          }

          /* Feature Grid */
          .ux-features {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 24px;
          }

          .ux-card {
            background-color: rgba(30, 41, 59, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.05);
            padding: 20px;
            border-radius: 16px;
            transition: all 0.3s ease;
          }

          .ux-card:hover {
            background-color: rgba(30, 41, 59, 0.8);
            border-color: rgba(217, 70, 239, 0.3);
            transform: translateY(-5px);
          }

          .ux-icon {
            width: 48px;
            height: 48px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            margin-bottom: 16px;
            background: linear-gradient(135deg, rgba(217, 70, 239, 0.2), rgba(217, 70, 239, 0.05));
            color: #e879f9;
            border: 1px solid rgba(217, 70, 239, 0.2);
          }

          .ux-card h3 {
            font-family: 'Poppins', sans-serif;
            font-size: 16px;
            font-weight: 600;
            margin: 0 0 8px 0;
            color: #f1f5f9;
          }

          .ux-card p {
            font-size: 13px;
            color: #94a3b8;
            margin: 0;
            line-height: 1.5;
          }

          /* Visual Mockup Container */
          .visual-container {
            width: 460px;
            height: 520px;
            position: relative;
            transform: perspective(1000px) rotateY(-10deg) rotateX(2deg);
          }

          /* Device Mockups */
          .device-desktop {
            position: absolute;
            top: 0;
            left: 0;
            width: 400px;
            height: 260px;
            background-color: #1e293b;
            border-radius: 12px;
            border: 1px solid rgba(255,255,255,0.1);
            box-shadow: 0 20px 40px -10px rgba(0,0,0,0.5);
            z-index: 2;
            padding: 10px;
          }

          .device-mobile {
            position: absolute;
            bottom: 0;
            right: 20px;
            width: 140px;
            height: 280px;
            background-color: #0f172a;
            border-radius: 20px;
            border: 4px solid #334155;
            box-shadow: 0 20px 40px -10px rgba(0,0,0,0.5);
            z-index: 3;
            padding: 8px;
          }

          /* Abstract UI Elements */
          .skeleton-header { height: 20px; width: 40%; background: #334155; border-radius: 4px; margin-bottom: 15px; }
          .skeleton-nav { height: 10px; width: 100%; background: #334155; border-radius: 2px; margin-bottom: 20px; display: flex; gap: 10px; }
          .skeleton-nav-item { height: 100%; width: 20%; background: #475569; border-radius: 2px; }
          
          .skeleton-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
          .skeleton-card { height: 80px; background: #334155; border-radius: 6px; position: relative; overflow: hidden; }
          .skeleton-card::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent);
            animation: shimmer 2s infinite;
          }

          .mobile-header { height: 15px; width: 60%; background: #334155; border-radius: 4px; margin: 10px auto 20px; }
          .mobile-card { height: 50px; width: 100%; background: #334155; border-radius: 8px; margin-bottom: 10px; }

          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }

          /* Animation Badge */
          .framer-badge {
            position: absolute;
            top: 40%;
            right: -20px;
            background: #ffffff;
            color: #000;
            padding: 10px 16px;
            border-radius: 30px;
            font-weight: 700;
            font-size: 14px;
            display: flex;
            align-items: center;
            gap: 8px;
            box-shadow: 0 10px 20px rgba(0,0,0,0.2);
            z-index: 4;
            transform: rotate(5deg);
          }

          html, body { height: 100%; margin: 0; }
        `}
      </style>
    </div>
  );
};

export default UIUX;