import React from 'react';

const TeacherDashboard = () => {
  return (
    <div className="slide-container">
      {/* Background Effects */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="content-wrapper">
        {/* Left Panel: Visual Mockup */}
        <div className="left-panel">
          <div className="dashboard-mockup">
            <div className="mockup-header">
              <div className="mockup-dot bg-red"></div>
              <div className="mockup-dot bg-yellow"></div>
              <div className="mockup-dot bg-green"></div>
            </div>
            <div className="mockup-body">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center">
                  <i className="fas fa-chalkboard-user text-slate-400"></i>
                </div>
                <div className="flex-1">
                  <div className="mockup-row w-60 mb-2"></div>
                  <div className="mockup-row w-40"></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="h-24 rounded-lg bg-slate-800 border border-slate-700 p-3">
                  <div className="text-2xl font-bold text-indigo-400 mb-1">8</div>
                  <div className="text-xs text-slate-500">Borrowed</div>
                </div>
                <div className="h-24 rounded-lg bg-slate-800 border border-slate-700 p-3">
                  <div className="text-2xl font-bold text-violet-400 mb-1">2</div>
                  <div className="text-xs text-slate-500">Due Soon</div>
                </div>
              </div>
              <div className="mockup-card">
                <i className="fas fa-id-card mockup-icon-large"></i>
                <div className="text-lg font-bold text-white mb-1">Faculty Access</div>
                <div className="text-sm text-indigo-200 opacity-70">Academic privileges enabled</div>
              </div>
            </div>
          </div>

          {/* Decorative floating elements */}
          <i className="fas fa-graduation-cap floating-icon" style={{ top: '20%', left: '20%' }}></i>
          <i className="fas fa-book-journal-whills floating-icon" style={{ bottom: '20%', right: '20%', animationDelay: '2s' }}></i>
        </div>

        {/* Right Panel: Content */}
        <div className="right-panel">
          <div className="header-section">
            <span className="role-tag">Academic Faculty</span>
            <h1 className="page-title">Teacher Dashboard</h1>
            <p className="page-subtitle">
              A streamlined interface empowering educators to manage course materials, research resources, and student recommendations.
            </p>
          </div>

          <div className="feature-list">
            {/* Feature 1 */}
            <div className="feature-item">
              <div className="icon-box">
                <i className="fas fa-magnifying-glass"></i>
              </div>
              <div className="feature-content">
                <h3>Catalog Search</h3>
                <p>Browse and search the complete digital library catalog for academic resources.</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="feature-item">
              <div className="icon-box">
                <i className="fas fa-bookmark"></i>
              </div>
              <div className="feature-content">
                <h3>Request Borrowing</h3>
                <p>Easily request books and journals for classroom use or personal research.</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="feature-item">
              <div className="icon-box">
                <i className="fas fa-clock-rotate-left"></i>
              </div>
              <div className="feature-content">
                <h3>Borrowing History</h3>
                <p>Access a complete log of previously borrowed and returned items.</p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="feature-item">
              <div className="icon-box">
                <i className="fas fa-calendar-check"></i>
              </div>
              <div className="feature-content">
                <h3>Due Date Tracking</h3>
                <p>Monitor return deadlines with automated reminders to avoid late returns.</p>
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
            top: -100px;
            left: -100px;
            width: 600px;
            height: 600px;
            background-color: #4f46e5;
          }
          .blob-2 {
            bottom: -100px;
            right: -100px;
            width: 500px;
            height: 500px;
            background-color: #7c3aed;
          }

          /* Layout Grid */
          .content-wrapper {
            display: flex;
            width: 100%;
            height: 100%;
            z-index: 10;
          }

          /* Left Panel - Visual */
          .left-panel {
            flex: 0 0 40%;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
          }

          /* Right Panel - Text */
          .right-panel {
            flex: 1;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding-right: 80px;
            padding-left: 40px;
          }

          /* Dashboard Mockup Graphic */
          .dashboard-mockup {
            width: 360px;
            height: 460px;
            background-color: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 24px;
            position: relative;
            box-shadow: 
                0 25px 50px -12px rgba(0, 0, 0, 0.5),
                0 0 0 1px rgba(255, 255, 255, 0.05);
            display: flex;
            flex-direction: column;
            overflow: hidden;
            transform: perspective(1000px) rotateY(10deg) rotateX(2deg);
            transition: transform 0.5s ease;
          }
          
          .dashboard-mockup:hover {
            transform: perspective(1000px) rotateY(5deg) rotateX(0deg) scale(1.02);
          }

          .mockup-header {
            height: 60px;
            border-bottom: 1px solid rgba(255,255,255,0.05);
            display: flex;
            align-items: center;
            padding: 0 20px;
            gap: 12px;
          }
          .mockup-dot { width: 10px; height: 10px; border-radius: 50%; }
          .bg-red { background-color: #ef4444; }
          .bg-yellow { background-color: #fbbf24; }
          .bg-green { background-color: #10b981; }

          .mockup-body {
            padding: 24px;
            flex: 1;
            display: flex;
            flex-direction: column;
            gap: 16px;
          }

          .mockup-row {
            height: 8px;
            background-color: rgba(255,255,255,0.05);
            border-radius: 4px;
            width: 100%;
          }
          .w-60 { width: 60%; }
          .w-80 { width: 80%; }
          
          .mockup-card {
            background-color: rgba(99, 102, 241, 0.1);
            border: 1px solid rgba(99, 102, 241, 0.2);
            border-radius: 12px;
            padding: 16px;
            margin-top: auto;
          }
          
          .mockup-icon-large {
            font-size: 48px;
            color: #818cf8;
            margin-bottom: 12px;
          }

          /* Typography */
          .header-section {
            margin-bottom: 40px;
          }
          
          .role-tag {
            display: inline-block;
            background-color: rgba(99, 102, 241, 0.15);
            color: #818cf8;
            font-size: 14px;
            font-weight: 600;
            padding: 6px 16px;
            border-radius: 20px;
            margin-bottom: 16px;
            border: 1px solid rgba(99, 102, 241, 0.3);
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

          /* Feature List */
          .feature-list {
            display: flex;
            flex-direction: column;
            gap: 20px;
          }

          .feature-item {
            display: flex;
            align-items: center;
            background-color: rgba(30, 41, 59, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.05);
            padding: 20px;
            border-radius: 16px;
            transition: all 0.3s ease;
          }

          .feature-item:hover {
            background-color: rgba(30, 41, 59, 0.8);
            transform: translateX(10px);
            border-color: rgba(99, 102, 241, 0.3);
          }

          .icon-box {
            width: 64px;
            height: 64px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 28px;
            flex-shrink: 0;
            margin-right: 24px;
            background-color: rgba(99, 102, 241, 0.1);
            color: #818cf8;
            border: 1px solid rgba(99, 102, 241, 0.2);
          }

          .feature-content h3 {
            font-family: 'Poppins', sans-serif;
            font-size: 20px;
            font-weight: 600;
            margin: 0 0 4px 0;
            color: #f1f5f9;
          }

          .feature-content p {
            font-size: 14px;
            color: #94a3b8;
            margin: 0;
          }

          /* Floating decoration */
          .floating-icon {
            position: absolute;
            font-size: 32px;
            color: rgba(255,255,255,0.1);
            animation: float 6s ease-in-out infinite;
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }

          html, body { height: 100%; margin: 0; }
        `}
      </style>
    </div>
  );
};

export default TeacherDashboard;