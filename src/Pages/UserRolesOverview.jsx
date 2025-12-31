import React from 'react';

const UserRolesOverview = () => {
  return (
    <div className="slide-container">
      {/* Background Elements */}
      <div className="bg-shape-1"></div>
      <div className="bg-shape-2"></div>

      {/* Header */}
      <div className="header">
        <h1 className="title">User Roles Overview</h1>
        <p className="subtitle">
          The system provides tailored access and specific dashboards for three distinct user types to ensure efficient management.
        </p>
        <div className="highlight-bar"></div>
      </div>

      {/* Role Cards Container */}
      <div className="cards-container">
        {/* Admin Card */}
        <div className="role-card">
          <div className="accent-bar admin-accent"></div>
          <div className="card-bg-glow admin-glow"></div>
          <div className="icon-container admin-icon-bg">
            <i className="fas fa-user-shield"></i>
          </div>
          <h2 className="role-title">Admin</h2>
          <span className="role-badge admin-badge">Full Control</span>
          <ul className="feature-list admin-list">
            <li className="feature-item">
              <i className="fas fa-book"></i>
              <span>Manage Books &amp; Inventory</span>
            </li>
            <li className="feature-item">
              <i className="fas fa-users-cog"></i>
              <span>Manage Teachers &amp; Students</span>
            </li>
            <li className="feature-item">
              <i className="fas fa-clipboard-check"></i>
              <span>Approve Requests</span>
            </li>
            <li className="feature-item">
              <i className="fas fa-chart-line"></i>
              <span>View System Reports</span>
            </li>
          </ul>
        </div>

        {/* Teacher Card */}
        <div className="role-card">
          <div className="accent-bar teacher-accent"></div>
          <div className="card-bg-glow teacher-glow"></div>
          <div className="icon-container teacher-icon-bg">
            <i className="fas fa-chalkboard-user"></i>
          </div>
          <h2 className="role-title">Teacher</h2>
          <span className="role-badge teacher-badge">Faculty Access</span>
          <ul className="feature-list teacher-list">
            <li className="feature-item">
              <i className="fas fa-magnifying-glass"></i>
              <span>Browse Catalog</span>
            </li>
            <li className="feature-item">
              <i className="fas fa-hand-holding-hand"></i>
              <span>Request Borrowing</span>
            </li>
            <li className="feature-item">
              <i className="fas fa-clock-rotate-left"></i>
              <span>View History</span>
            </li>
            <li className="feature-item">
              <i className="fas fa-calendar-check"></i>
              <span>Track Due Dates</span>
            </li>
          </ul>
        </div>

        {/* Student Card */}
        <div className="role-card">
          <div className="accent-bar student-accent"></div>
          <div className="card-bg-glow student-glow"></div>
          <div className="icon-container student-icon-bg">
            <i className="fas fa-graduation-cap"></i>
          </div>
          <h2 className="role-title">Student</h2>
          <span className="role-badge student-badge">Member Access</span>
          <ul className="feature-list student-list">
            <li className="feature-item">
              <i className="fas fa-magnifying-glass"></i>
              <span>Search &amp; View Books</span>
            </li>
            <li className="feature-item">
              <i className="fas fa-hand-pointer"></i>
              <span>Request to Borrow</span>
            </li>
            <li className="feature-item">
              <i className="fas fa-spinner"></i>
              <span>Check Status</span>
            </li>
            <li className="feature-item">
              <i className="fas fa-bell"></i>
              <span>Return Deadlines</span>
            </li>
          </ul>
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
            align-items: center;
            padding: 50px;
            box-sizing: border-box;
          }

          /* Background Shapes */
          .bg-shape-1 {
            position: absolute;
            top: -100px;
            left: 20%;
            width: 600px;
            height: 600px;
            background-color: #1e3a8a;
            border-radius: 50%;
            opacity: 0.2;
            z-index: 0;
            filter: blur(80px);
          }
          .bg-shape-2 {
            position: absolute;
            bottom: -100px;
            right: 20%;
            width: 500px;
            height: 500px;
            background-color: #4c1d95;
            border-radius: 50%;
            opacity: 0.2;
            z-index: 0;
            filter: blur(80px);
          }

          /* Header */
          .header {
            z-index: 10;
            text-align: center;
            margin-bottom: 50px;
            width: 100%;
          }
          .title {
            font-family: 'Poppins', sans-serif;
            font-size: 42px;
            font-weight: 700;
            color: #f8fafc;
            margin-bottom: 12px;
          }
          .subtitle {
            font-size: 18px;
            color: #94a3b8;
            max-width: 800px;
            margin: 0 auto;
          }
          .highlight-bar {
            width: 80px;
            height: 4px;
            background-color: #3b82f6;
            margin: 16px auto 0;
            border-radius: 2px;
          }

          /* Cards Container */
          .cards-container {
            display: flex;
            justify-content: center;
            gap: 40px;
            width: 100%;
            max-width: 1100px;
            z-index: 10;
          }

          /* Role Card */
          .role-card {
            flex: 1;
            background-color: rgba(30, 41, 59, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 20px;
            padding: 30px;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            position: relative;
            transition: all 0.3s ease;
            backdrop-filter: blur(10px);
            overflow: hidden;
          }

          .role-card:hover {
            transform: translateY(-10px);
            background-color: rgba(30, 41, 59, 0.7);
            border-color: rgba(255, 255, 255, 0.15);
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          }

          /* Top Accent Bar */
          .accent-bar {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 6px;
          }
          .admin-accent { background-color: #ef4444; }
          .teacher-accent { background-color: #3b82f6; }
          .student-accent { background-color: #10b981; }

          /* Icon Container */
          .icon-container {
            width: 90px;
            height: 90px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 24px;
            font-size: 36px;
            position: relative;
            z-index: 2;
          }

          /* Specific Icon Colors */
          .admin-icon-bg {
            background-color: rgba(239, 68, 68, 0.1);
            color: #f87171;
            border: 1px solid rgba(239, 68, 68, 0.2);
          }
          .teacher-icon-bg {
            background-color: rgba(59, 130, 246, 0.1);
            color: #60a5fa;
            border: 1px solid rgba(59, 130, 246, 0.2);
          }
          .student-icon-bg {
            background-color: rgba(16, 185, 129, 0.1);
            color: #34d399;
            border: 1px solid rgba(16, 185, 129, 0.2);
          }

          /* Card Content */
          .role-title {
            font-family: 'Poppins', sans-serif;
            font-size: 24px;
            font-weight: 700;
            color: #fff;
            margin-bottom: 8px;
          }
          
          .role-badge {
            font-size: 12px;
            text-transform: uppercase;
            letter-spacing: 1px;
            padding: 4px 12px;
            border-radius: 20px;
            margin-bottom: 20px;
            font-weight: 600;
          }
          .admin-badge { background-color: rgba(239, 68, 68, 0.2); color: #fca5a5; }
          .teacher-badge { background-color: rgba(59, 130, 246, 0.2); color: #93c5fd; }
          .student-badge { background-color: rgba(16, 185, 129, 0.2); color: #86efac; }

          .feature-list {
            list-style: none;
            padding: 0;
            margin: 0;
            width: 100%;
            text-align: left;
          }

          .feature-item {
            display: flex;
            align-items: center;
            gap: 12px;
            color: #cbd5e1;
            font-size: 14px;
            margin-bottom: 12px;
            padding-bottom: 12px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          }

          .feature-item:last-child {
            border-bottom: none;
            margin-bottom: 0;
            padding-bottom: 0;
          }

          .feature-item i {
            width: 20px;
            text-align: center;
          }
          .admin-list i { color: #f87171; }
          .teacher-list i { color: #60a5fa; }
          .student-list i { color: #34d399; }

          /* Floating decoration inside cards */
          .card-bg-glow {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 200px;
            height: 200px;
            border-radius: 50%;
            filter: blur(60px);
            z-index: 0;
            pointer-events: none;
          }
          .admin-glow { background-color: rgba(239, 68, 68, 0.05); }
          .teacher-glow { background-color: rgba(59, 130, 246, 0.05); }
          .student-glow { background-color: rgba(16, 185, 129, 0.05); }

          html, body { height: 100%; margin: 0; }
        `}
      </style>
    </div>
  );
};

export default UserRolesOverview;