import React from 'react';

const AuthenticationSecurity = () => {
  return (
    <div className="slide-container">
      {/* Background Effects */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="content-wrapper">
        {/* Left Panel: Visual Mockup */}
        <div className="left-panel">
          <div className="shield-container">
            {/* Center Shield */}
            <div className="shield-icon-wrapper">
              <i className="fas fa-shield-halved main-shield"></i>
              <i className="fas fa-lock lock-overlay"></i>
            </div>
            <div className="text-center px-8">
              <p className="text-white font-bold text-xl mb-2">Secure Gateway</p>
              <p className="text-slate-400 text-sm">Powered by Google Firebase</p>
            </div>

            {/* Floating Badges */}
            <div className="security-badge badge-1">
              <i className="fas fa-check-circle badge-icon"></i>
              <span>Encrypted</span>
            </div>
            <div className="security-badge badge-2">
              <i className="fas fa-user-check badge-icon"></i>
              <span>Verified User</span>
            </div>
            <div className="security-badge badge-3">
              <i className="fas fa-key badge-icon"></i>
              <span>Auth Token</span>
            </div>
          </div>
        </div>

        {/* Right Panel: Content */}
        <div className="right-panel">
          <div className="header-section">
            <span className="role-tag">System Security</span>
            <h1 className="page-title">Authentication &amp; Security</h1>
            <p className="page-subtitle">
              We prioritize data integrity and user privacy using industry-standard authentication protocols.
            </p>
          </div>

          <div className="feature-grid">
            {/* Feature 1 */}
            <div className="feature-item">
              <div className="icon-box">
                <i className="fab fa-google"></i>
              </div>
              <div className="feature-content">
                <h3>Firebase Auth</h3>
                <p>Robust and secure sign-in methods including email/password and social providers.</p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="feature-item">
              <div className="icon-box blue">
                <i className="fas fa-user-tag"></i>
              </div>
              <div className="feature-content">
                <h3>Role-Based Access</h3>
                <p>Strict permission controls separate Admin, Teacher, and Student functionalities.</p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="feature-item">
              <div className="icon-box green">
                <i className="fas fa-route"></i>
              </div>
              <div className="feature-content">
                <h3>Protected Routes</h3>
                <p>Frontend middleware prevents unauthorized navigation to restricted dashboard pages.</p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="feature-item">
              <div className="icon-box purple">
                <i className="fas fa-file-shield"></i>
              </div>
              <div className="feature-content">
                <h3>Session Security</h3>
                <p>Secure token management ensures valid sessions and protects against hijacking.</p>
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
            background-color: #f59e0b;
          }
          .blob-2 {
            bottom: -100px;
            right: -100px;
            width: 500px;
            height: 500px;
            background-color: #0ea5e9;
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

          /* Central Shield Visual */
          .shield-container {
            width: 380px;
            height: 480px;
            background-color: #1e293b;
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 24px;
            position: relative;
            box-shadow: 
                0 25px 50px -12px rgba(0, 0, 0, 0.5),
                inset 0 0 40px rgba(0,0,0,0.5);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            transform: perspective(1000px) rotateY(10deg) rotateX(2deg);
          }

          .shield-icon-wrapper {
            width: 160px;
            height: 160px;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            margin-bottom: 40px;
          }

          .main-shield {
            font-size: 140px;
            color: #f59e0b;
            filter: drop-shadow(0 0 20px rgba(245, 158, 11, 0.3));
            z-index: 2;
          }

          .lock-overlay {
            position: absolute;
            font-size: 50px;
            color: #ffffff;
            z-index: 3;
            background-color: #1e293b;
            padding: 10px;
            border-radius: 50%;
            border: 4px solid #0f172a;
            bottom: 30px;
          }

          /* Security badges around the shield */
          .security-badge {
            position: absolute;
            background-color: rgba(30, 41, 59, 0.9);
            border: 1px solid rgba(255, 255, 255, 0.1);
            padding: 12px 20px;
            border-radius: 50px;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.3);
            font-weight: 600;
            font-size: 14px;
            color: #cbd5e1;
            z-index: 4;
            animation: float-badge 4s ease-in-out infinite;
          }

          .badge-1 { top: 60px; right: -20px; animation-delay: 0s; }
          .badge-2 { bottom: 80px; left: -30px; animation-delay: 1.5s; }
          .badge-3 { top: 180px; right: -40px; animation-delay: 0.8s; }

          @keyframes float-badge {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }

          .badge-icon {
            color: #10b981;
          }

          /* Typography */
          .header-section {
            margin-bottom: 40px;
          }
          
          .role-tag {
            display: inline-block;
            background-color: rgba(245, 158, 11, 0.15);
            color: #fbbf24;
            font-size: 14px;
            font-weight: 600;
            padding: 6px 16px;
            border-radius: 20px;
            margin-bottom: 16px;
            border: 1px solid rgba(245, 158, 11, 0.3);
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
          .feature-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
          }

          .feature-item {
            display: flex;
            flex-direction: column;
            background-color: rgba(30, 41, 59, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.05);
            padding: 24px;
            border-radius: 16px;
            transition: all 0.3s ease;
          }

          .feature-item:hover {
            background-color: rgba(30, 41, 59, 0.8);
            transform: translateY(-5px);
            border-color: rgba(245, 158, 11, 0.3);
          }

          .icon-box {
            width: 50px;
            height: 50px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            margin-bottom: 16px;
            background-color: rgba(245, 158, 11, 0.1);
            color: #fbbf24;
            border: 1px solid rgba(245, 158, 11, 0.2);
          }

          .icon-box.blue {
            background-color: rgba(14, 165, 233, 0.1);
            color: #38bdf8;
            border-color: rgba(14, 165, 233, 0.2);
          }
          .icon-box.green {
            background-color: rgba(16, 185, 129, 0.1);
            color: #34d399;
            border-color: rgba(16, 185, 129, 0.2);
          }
          .icon-box.purple {
            background-color: rgba(139, 92, 246, 0.1);
            color: #a78bfa;
            border-color: rgba(139, 92, 246, 0.2);
          }

          .feature-content h3 {
            font-family: 'Poppins', sans-serif;
            font-size: 18px;
            font-weight: 600;
            margin: 0 0 8px 0;
            color: #f1f5f9;
          }

          .feature-content p {
            font-size: 14px;
            color: #94a3b8;
            margin: 0;
            line-height: 1.5;
          }

          html, body { height: 100%; margin: 0; }
        `}
      </style>
    </div>
  );
};

export default AuthenticationSecurity;