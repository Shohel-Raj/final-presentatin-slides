import React from 'react';

const Conclusion = () => {
  return (
    <div className="slide-container">
      {/* Background */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="decor-line decor-left"></div>
      <div className="decor-line decor-right"></div>

      <div className="content-wrapper">
        {/* Icon */}
        <div className="hero-icon-container">
          <i className="fas fa-book-open-reader hero-icon"></i>
          <div className="success-badge">
            <i className="fas fa-check"></i>
          </div>
        </div>

        {/* Text Content */}
        <div className="tag-line">Project Summary</div>
        <h1 className="main-title">A Modern Library Solution</h1>
        <p className="subtitle">
          CBPI BOOKTRACK successfully modernizes traditional library operations. 
          By integrating the MERN stack with robust security, we have created a scalable, 
          efficient, and user-friendly digital ecosystem for our institute.
        </p>

        {/* Key Takeaways */}
        <div className="summary-points">
          <div className="point-item">
            <i className="fas fa-bolt point-icon"></i>
            <span>High Efficiency</span>
          </div>
          <div className="point-item">
            <i className="fas fa-shield-halved point-icon"></i>
            <span>Secure Access</span>
          </div>
          <div className="point-item">
            <i className="fas fa-users point-icon"></i>
            <span>Better Experience</span>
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
            align-items: center;
            justify-content: center;
          }

          /* Background Effects */
          .bg-blob {
            position: absolute;
            border-radius: 50%;
            filter: blur(100px);
            opacity: 0.15;
            z-index: 0;
          }
          .blob-1 {
            top: -150px;
            left: -150px;
            width: 800px;
            height: 800px;
            background-color: #3b82f6;
          }
          .blob-2 {
            bottom: -150px;
            right: -150px;
            width: 800px;
            height: 800px;
            background-color: #10b981;
          }

          /* Content Wrapper */
          .content-wrapper {
            position: relative;
            z-index: 10;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            max-width: 900px;
            padding: 40px;
          }

          /* Hero Icon */
          .hero-icon-container {
            width: 140px;
            height: 140px;
            background-color: rgba(30, 41, 59, 0.5);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 40px;
            box-shadow: 
                0 0 0 10px rgba(59, 130, 246, 0.05),
                0 0 0 20px rgba(59, 130, 246, 0.02),
                0 20px 40px rgba(0,0,0,0.5);
            position: relative;
          }

          .hero-icon {
            font-size: 64px;
            color: #60a5fa;
            filter: drop-shadow(0 0 15px rgba(96, 165, 250, 0.5));
          }

          /* Success Checkmark Badge */
          .success-badge {
            position: absolute;
            bottom: 0;
            right: 0;
            width: 44px;
            height: 44px;
            background-color: #10b981;
            border: 4px solid #0f172a;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 20px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.3);
          }

          /* Typography */
          .tag-line {
            display: inline-block;
            background-color: rgba(59, 130, 246, 0.1);
            color: #60a5fa;
            font-size: 14px;
            font-weight: 600;
            padding: 8px 20px;
            border-radius: 30px;
            margin-bottom: 24px;
            border: 1px solid rgba(59, 130, 246, 0.2);
            text-transform: uppercase;
            letter-spacing: 2px;
          }

          .main-title {
            font-family: 'Poppins', sans-serif;
            font-size: 56px;
            font-weight: 700;
            margin: 0 0 24px 0;
            color: white;
            line-height: 1.1;
            letter-spacing: -1px;
          }

          .subtitle {
            font-size: 20px;
            color: #cbd5e1;
            line-height: 1.6;
            margin: 0 0 40px 0;
            max-width: 800px;
          }

          /* Summary Points */
          .summary-points {
            display: flex;
            gap: 20px;
            justify-content: center;
            margin-top: 10px;
          }

          .point-item {
            background-color: rgba(30, 41, 59, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.05);
            padding: 16px 24px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            gap: 12px;
            color: #e2e8f0;
            font-weight: 500;
            font-size: 15px;
            transition: all 0.3s ease;
          }

          .point-item:hover {
            background-color: rgba(30, 41, 59, 0.8);
            transform: translateY(-3px);
            border-color: rgba(96, 165, 250, 0.3);
          }

          .point-icon {
            color: #10b981;
          }

          /* Decorative Side Elements */
          .decor-line {
            position: absolute;
            height: 1px;
            background-color: rgba(255,255,255,0.1);
            width: 200px;
          }
          
          .decor-left { left: 0; top: 50%; }
          .decor-right { right: 0; top: 50%; }

          html, body { height: 100%; margin: 0; }
        `}
      </style>
    </div>
  );
};

export default Conclusion;