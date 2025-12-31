import React from 'react';

const KeyFeatures = () => {
  return (
    <div className="slide-container">
      {/* Background Effects */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="content-wrapper">
        {/* Left Panel: Visual */}
        <div className="left-panel">
          <div className="feature-hub">
            <div className="center-circle">
              <i className="fas fa-layer-group text-4xl text-purple-400"></i>
              {/* Orbiting Icons */}
              <div className="orbit-item" style={{ top: '-20px', left: '40px' }}>
                <i className="fas fa-book"></i>
              </div>
              <div className="orbit-item" style={{ bottom: '-20px', right: '40px' }}>
                <i className="fas fa-user-shield"></i>
              </div>
              <div className="orbit-item" style={{ top: '40px', right: '-20px' }}>
                <i className="fas fa-bell"></i>
              </div>
              <div className="orbit-item" style={{ bottom: '40px', left: '-20px' }}>
                <i className="fas fa-search"></i>
              </div>
            </div>
            <div className="text-center mt-4">
              <h3 className="text-xl font-bold text-white mb-2">Core System</h3>
              <p className="text-sm text-slate-400 px-4">
                Integrated modules working seamlessly together
              </p>
            </div>
            {/* Abstract Lines */}
            <div className="w-full mt-6 px-4 space-y-2">
              <div className="h-1 bg-slate-700 rounded w-full overflow-hidden relative">
                <div className="absolute top-0 left-0 h-full bg-purple-500 w-2/3 opacity-50"></div>
              </div>
              <div className="h-1 bg-slate-700 rounded w-3/4 overflow-hidden relative">
                <div className="absolute top-0 left-0 h-full bg-pink-500 w-1/2 opacity-50"></div>
              </div>
              <div className="h-1 bg-slate-700 rounded w-5/6 overflow-hidden relative">
                <div className="absolute top-0 left-0 h-full bg-blue-500 w-3/4 opacity-50"></div>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <i className="fas fa-code floating-shape text-6xl" style={{ top: '10%', right: '10%' }}></i>
          <i className="fas fa-wifi floating-shape text-5xl" style={{ bottom: '10%', left: '10%' }}></i>
        </div>

        {/* Right Panel: Content */}
        <div className="right-panel">
          <div className="header-section">
            <span className="role-tag">System Capabilities</span>
            <h1 className="page-title">Key Features</h1>
            <p className="page-subtitle">
              A powerful suite of tools designed to streamline library operations and enhance the user experience.
            </p>
          </div>

          <div className="feature-grid">
            {/* Feature 1 */}
            <div className="feature-item">
              <div className="icon-box">
                <i className="fas fa-book-open"></i>
              </div>
              <div className="feature-content">
                <h3>Digital Book Catalog</h3>
                <p>Complete digital inventory management with easy addition, updates, and deletion of books.</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="feature-item">
              <div className="icon-box">
                <i className="fas fa-users-gear"></i>
              </div>
              <div className="feature-content">
                <h3>Role-Based Dashboards</h3>
                <p>Dedicated interfaces for Admins, Teachers, and Students with specific permissions.</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="feature-item">
              <div className="icon-box">
                <i className="fas fa-arrow-right-arrow-left"></i>
              </div>
              <div className="feature-content">
                <h3>Borrow &amp; Return</h3>
                <p>Efficient tracking of book circulation with history logs and status updates.</p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="feature-item">
              <div className="icon-box">
                <i className="fas fa-bell"></i>
              </div>
              <div className="feature-content">
                <h3>Due-Date Reminders</h3>
                <p>Automated alerts to keep users informed about return deadlines and overdue items.</p>
              </div>
            </div>

            {/* Feature 5 */}
            <div className="feature-item">
              <div className="icon-box">
                <i className="fas fa-magnifying-glass"></i>
              </div>
              <div className="feature-content">
                <h3>Search &amp; Filters</h3>
                <p>Advanced search functionality to quickly locate books by title, author, or category.</p>
              </div>
            </div>

            {/* Feature 6 */}
            <div className="feature-item">
              <div className="icon-box">
                <i className="fas fa-bolt"></i>
              </div>
              <div className="feature-content">
                <h3>Real-Time Updates</h3>
                <p>Instant status reflection across all dashboards when books are issued or returned.</p>
              </div>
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
            background-color: #8b5cf6;
          }
          .blob-2 {
            bottom: -100px;
            right: -100px;
            width: 500px;
            height: 500px;
            background-color: #ec4899;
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
            flex: 0 0 35%;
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
            padding-right: 60px;
            padding-left: 20px;
          }

          /* 3D Graphic */
          .feature-hub {
            width: 320px;
            height: 420px;
            background: linear-gradient(145deg, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95));
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 24px;
            position: relative;
            box-shadow: 
                0 25px 50px -12px rgba(0, 0, 0, 0.5),
                0 0 0 1px rgba(255, 255, 255, 0.05);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            transform: perspective(1000px) rotateY(10deg) rotateX(2deg);
            padding: 20px;
          }

          .center-circle {
            width: 120px;
            height: 120px;
            border-radius: 50%;
            background: rgba(139, 92, 246, 0.1);
            border: 2px solid rgba(139, 92, 246, 0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 30px;
            box-shadow: 0 0 30px rgba(139, 92, 246, 0.2);
            position: relative;
          }

          .orbit-item {
            position: absolute;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: #1e293b;
            border: 1px solid rgba(255,255,255,0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #a78bfa;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3);
          }

          /* Typography */
          .header-section {
            margin-bottom: 30px;
          }
          
          .role-tag {
            display: inline-block;
            background-color: rgba(139, 92, 246, 0.15);
            color: #a78bfa;
            font-size: 14px;
            font-weight: 600;
            padding: 6px 16px;
            border-radius: 20px;
            margin-bottom: 12px;
            border: 1px solid rgba(139, 92, 246, 0.3);
            letter-spacing: 1px;
            text-transform: uppercase;
          }

          .page-title {
            font-family: 'Poppins', sans-serif;
            font-size: 42px;
            font-weight: 700;
            margin: 0;
            color: white;
            line-height: 1.1;
          }

          .page-subtitle {
            font-size: 16px;
            color: #94a3b8;
            margin-top: 8px;
            max-width: 600px;
          }

          /* Grid Layout for 6 Features */
          .feature-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
            width: 100%;
          }

          .feature-item {
            display: flex;
            align-items: flex-start;
            background-color: rgba(30, 41, 59, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.05);
            padding: 16px;
            border-radius: 14px;
            transition: all 0.3s ease;
            height: 100%;
          }

          .feature-item:hover {
            background-color: rgba(30, 41, 59, 0.8);
            transform: translateY(-2px);
            border-color: rgba(139, 92, 246, 0.3);
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.2);
          }

          .icon-box {
            width: 48px;
            height: 48px;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            flex-shrink: 0;
            margin-right: 16px;
            background: linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(139, 92, 246, 0.05));
            color: #a78bfa;
            border: 1px solid rgba(139, 92, 246, 0.2);
          }

          .feature-content h3 {
            font-family: 'Poppins', sans-serif;
            font-size: 16px;
            font-weight: 600;
            margin: 0 0 4px 0;
            color: #f1f5f9;
          }

          .feature-content p {
            font-size: 13px;
            color: #94a3b8;
            margin: 0;
            line-height: 1.4;
          }

          /* Floating decoration */
          .floating-shape {
            position: absolute;
            opacity: 0.1;
            z-index: 1;
          }

          html, body { height: 100%; margin: 0; }
        `}
      </style>
    </div>
  );
};

export default KeyFeatures;