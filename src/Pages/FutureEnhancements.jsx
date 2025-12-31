import React from 'react';

const FutureEnhancements = () => {
  return (
    <div className="slide-container">
      {/* Background */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="header-section">
        <span className="role-tag">Roadmap</span>
        <h1 className="page-title">Future Enhancements</h1>
        <p className="page-subtitle">
          Our development plan to scale CBPI BOOKTRACK with advanced features and smarter integrations.
        </p>
      </div>

      <div className="timeline-wrapper">
        <div className="timeline-line-bg"></div>
        <div className="timeline-progress"></div>

        <div className="timeline-items">
          {/* Item 1: Fine Payment (Top) */}
          <div className="t-item top accent-green">
            <div className="t-card">
              <div className="t-icon">
                <i className="fas fa-credit-card"></i>
              </div>
              <h3 className="t-title">Online Fines</h3>
              <p className="t-desc">
                Integrated payment gateway for students to pay late fees digitally.
              </p>
            </div>
            <div className="t-line"></div>
            <div className="t-dot"></div>
            <span className="phase-tag">Phase 1</span>
          </div>

          {/* Item 2: Notifications (Bottom) */}
          <div className="t-item bottom accent-blue">
            <span className="phase-tag">Phase 2</span>
            <div className="t-dot"></div>
            <div className="t-line"></div>
            <div className="t-card">
              <div className="t-icon">
                <i className="fas fa-comment-sms"></i>
              </div>
              <h3 className="t-title">Smart Alerts</h3>
              <p className="t-desc">
                Automated Email &amp; SMS notifications for due dates and library updates.
              </p>
            </div>
          </div>

          {/* Item 3: Reservations (Top) */}
          <div className="t-item top accent-purple">
            <div className="t-card">
              <div className="t-icon">
                <i className="fas fa-calendar-check"></i>
              </div>
              <h3 className="t-title">Book Reserve</h3>
              <p className="t-desc">
                Allow users to reserve unavailable books and join waitlists.
              </p>
            </div>
            <div className="t-line"></div>
            <div className="t-dot"></div>
            <span className="phase-tag">Phase 3</span>
          </div>

          {/* Item 4: Analytics (Bottom) */}
          <div className="t-item bottom accent-amber">
            <span className="phase-tag">Phase 4</span>
            <div className="t-dot"></div>
            <div className="t-line"></div>
            <div className="t-card">
              <div className="t-icon">
                <i className="fas fa-chart-line"></i>
              </div>
              <h3 className="t-title">Adv. Analytics</h3>
              <p className="t-desc">
                Deep insights into reading trends and inventory usage reports.
              </p>
            </div>
          </div>

          {/* Item 5: QR System (Top) */}
          <div className="t-item top accent-pink">
            <div className="t-card">
              <div className="t-icon">
                <i className="fas fa-qrcode"></i>
              </div>
              <h3 className="t-title">QR Integration</h3>
              <p className="t-desc">
                Fast-track book issuing and returning by scanning dynamic QR codes.
              </p>
            </div>
            <div className="t-line"></div>
            <div className="t-dot"></div>
            <span className="phase-tag">Phase 5</span>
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
            flex-direction: column;
            padding: 50px 80px;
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
            left: 200px;
            width: 600px;
            height: 600px;
            background-color: #3b82f6;
          }
          .blob-2 {
            bottom: -200px;
            right: 100px;
            width: 600px;
            height: 600px;
            background-color: #8b5cf6;
          }

          /* Header Section */
          .header-section {
            text-align: center;
            position: relative;
            z-index: 10;
            margin-bottom: 20px;
          }

          .role-tag {
            display: inline-block;
            background-color: rgba(6, 182, 212, 0.15);
            color: #22d3ee;
            font-size: 14px;
            font-weight: 600;
            padding: 6px 16px;
            border-radius: 20px;
            margin-bottom: 16px;
            border: 1px solid rgba(6, 182, 212, 0.3);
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
            margin: 12px auto 0;
            max-width: 700px;
          }

          /* Timeline Container */
          .timeline-wrapper {
            flex: 1;
            position: relative;
            z-index: 10;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0 40px;
          }

          /* The horizontal line */
          .timeline-line-bg {
            position: absolute;
            left: 0;
            right: 0;
            top: 50%;
            height: 4px;
            background-color: rgba(71, 85, 105, 0.5);
            border-radius: 2px;
            transform: translateY(-50%);
            z-index: 0;
          }

          /* Progress indicator */
          .timeline-progress {
            position: absolute;
            left: 0;
            width: 10%;
            top: 50%;
            height: 4px;
            background-color: #22d3ee;
            border-radius: 2px;
            transform: translateY(-50%);
            z-index: 1;
            box-shadow: 0 0 15px rgba(34, 211, 238, 0.5);
          }

          /* Timeline Items Container */
          .timeline-items {
            display: flex;
            justify-content: space-between;
            width: 100%;
            height: 420px;
            position: relative;
            z-index: 2;
          }

          /* Individual Item Column */
          .t-item {
            position: relative;
            width: 200px;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          /* Center Dot */
          .t-dot {
            width: 20px;
            height: 20px;
            background-color: #0f172a;
            border: 4px solid #475569;
            border-radius: 50%;
            z-index: 5;
            transition: all 0.3s ease;
            box-shadow: 0 0 0 4px #0f172a;
          }

          .t-item:hover .t-dot {
            transform: scale(1.3);
            border-color: #fff;
            box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
          }

          /* Connector Line */
          .t-line {
            position: absolute;
            width: 2px;
            background-color: rgba(71, 85, 105, 0.5);
            left: 50%;
            transform: translateX(-50%);
            transition: height 0.3s ease, background-color 0.3s ease;
          }

          /* Card Positioning */
          .t-card {
            position: absolute;
            width: 200px;
            background-color: rgba(30, 41, 59, 0.6);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            padding: 16px;
            text-align: center;
            transition: all 0.3s ease;
            display: flex;
            flex-direction: column;
            align-items: center;
            backdrop-filter: blur(4px);
          }

          .t-card:hover {
            background-color: rgba(30, 41, 59, 0.95);
            transform: scale(1.05);
            z-index: 20;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          }

          /* Top items */
          .t-item.top .t-card {
            bottom: 56%;
          }
          .t-item.top .t-line {
            bottom: 50%;
            height: 6%;
            top: auto;
          }
          .t-item.top:hover .t-line {
            height: 20px;
            background-color: #fff;
          }

          /* Bottom items */
          .t-item.bottom .t-card {
            top: 56%;
          }
          .t-item.bottom .t-line {
            top: 50%;
            height: 6%;
            bottom: auto;
          }
          .t-item.bottom:hover .t-line {
            height: 20px;
            background-color: #fff;
          }

          /* Content Styling */
          .t-icon {
            width: 44px;
            height: 44px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            margin-bottom: 12px;
            transition: all 0.3s ease;
          }

          .t-title {
            font-family: 'Poppins', sans-serif;
            font-size: 15px;
            font-weight: 600;
            margin: 0 0 6px 0;
            color: #f1f5f9;
          }

          .t-desc {
            font-size: 12px;
            color: #94a3b8;
            margin: 0;
            line-height: 1.4;
          }

          /* Accent Colors */
          .accent-green .t-icon { background: rgba(16, 185, 129, 0.1); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.2); }
          .accent-green .t-dot { border-color: #34d399; }
          .accent-green:hover .t-card { border-color: rgba(16, 185, 129, 0.4); }
          
          .accent-blue .t-icon { background: rgba(59, 130, 246, 0.1); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.2); }
          .accent-blue .t-dot { border-color: #60a5fa; }
          .accent-blue:hover .t-card { border-color: rgba(59, 130, 246, 0.4); }

          .accent-purple .t-icon { background: rgba(139, 92, 246, 0.1); color: #a78bfa; border: 1px solid rgba(139, 92, 246, 0.2); }
          .accent-purple .t-dot { border-color: #a78bfa; }
          .accent-purple:hover .t-card { border-color: rgba(139, 92, 246, 0.4); }

          .accent-amber .t-icon { background: rgba(245, 158, 11, 0.1); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.2); }
          .accent-amber .t-dot { border-color: #fbbf24; }
          .accent-amber:hover .t-card { border-color: rgba(245, 158, 11, 0.4); }

          .accent-pink .t-icon { background: rgba(236, 72, 153, 0.1); color: #f472b6; border: 1px solid rgba(236, 72, 153, 0.2); }
          .accent-pink .t-dot { border-color: #f472b6; }
          .accent-pink:hover .t-card { border-color: rgba(236, 72, 153, 0.4); }

          /* Phase Tags */
          .phase-tag {
            position: absolute;
            font-size: 10px;
            font-weight: 700;
            color: rgba(255,255,255,0.4);
            letter-spacing: 1px;
            text-transform: uppercase;
          }
          .top .phase-tag { bottom: -25px; }
          .bottom .phase-tag { top: -25px; }

          html, body { height: 100%; margin: 0; }
        `}
      </style>
    </div>
  );
};

export default FutureEnhancements;