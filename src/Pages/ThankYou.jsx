import React from 'react';

const teamData = [
  {
    Image: "https://iili.io/fXO262R.png",
    Name: "Mohammed Shohel",
    Designation: "Full-stack Developer (MERN)",
    Position: "Team Co-Leader",
    Roll: "689225"
  },
  {
    Image: "https://iili.io/fXOeZNe.png",
    Name: "MD. Kasem",
    Designation: "Developer & Tester",
    Position: "Team Leader",
    Roll: "689197"
  },
  {
    Image: "https://iili.io/fXOtRmG.jpg",
    Name: "Nahimul Alam Nahim",
    Designation: "Front-end Developer",
    Roll: "689259"
  },
  {
    Image: "https://iili.io/fXOtTdX.jpg",
    Name: "Kumkuma Hosna",
    Designation: "Front-end Developer",
    Roll: "689195"
  },
  {
    Image: "https://iili.io/fXOt01S.png",
    Name: "Shemo Dey",
    Designation: "Team Supporter",
    Roll: "689158"
  },
  {
    Image: "https://iili.io/fXOtzgt.jpg",
    Name: "Abdul Hai",
    Designation: "Team Supporter",
    Roll: "689208"
  },
  {
    Image: "https://iili.io/fXOtAes.png",
    Name: "Choton Rudra",
    Designation: "Team Supporter",
    Roll: "689180"
  },
  {
    Image: "https://iili.io/fXOtSYF.jpg",
    Name: "Abdullah Al Jihad",
    Designation: "Team Supporter",
    Roll: "689219"
  }
];

const ThankYou = () => {
  return (
    <div className="slide-container">
      {/* Background Blobs */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="two-column-layout">
        {/* Left Column: Q&A / Thank You Section */}
        <div className="qa-section">
          <div className="hero-icon-container">
            <i className="fas fa-comments hero-icon"></i>
            <div className="question-badge">
              <i className="fas fa-question"></i>
            </div>
          </div>

          <div className="tag-line">Q&amp;A Session</div>
          <h1 className="main-title">Thank You!</h1>
          <p className="subtitle">
            We appreciate your time and attention. We are now happy to answer any questions you may have regarding the CBPI BOOKTRACK system.
          </p>

          <div className="presentation-info">
            <div className="info-card">
              <i className="fas fa-users icon"></i>
              <div>
                <span className="label">Presented by:</span>
                <span className="value"> Team Alpha</span>
              </div>
            </div>
            <div className="info-card">
              <i className="fas fa-building-columns icon"></i>
              <div>
                <span className="label">Institute:</span>
                <span className="value">CBPI</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Team Members */}
        <div className="team-section">
          <h2 className="team-title">Meet Our Team</h2>
          <div className="team-grid">
            {teamData.map((member, index) => (
              <div key={index} className="team-card">
                <div className="avatar-wrapper">
                  <img
                    src={member.Image}
                    alt={member.Name}
                    className="avatar"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/150?text=No+Image";
                    }}
                  />
                </div>
                <div className="card-body">
                  <h3 className="member-name">{member.Name}</h3>
                  {member.Position && <p className="member-position">{member.Position}</p>}
                  <p className="member-designation">{member.Designation}</p>
                  <p className="member-roll">Roll: {member.Roll}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .slide-container {
          width: 100%;
          height: 100vh;
          position: relative;
          background-color: #0f172a;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
          box-sizing: border-box;
        }

        /* Background Blobs */
        .bg-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          opacity: 0.2;
          z-index: 0;
        }
        .blob-1 {
          top: -200px;
          left: -200px;
          width: 900px;
          height: 900px;
          background-color: #3b82f6;
        }
        .blob-2 {
          bottom: -200px;
          right: -200px;
          width: 900px;
          height: 900px;
          background-color: #10b981;
        }

        .two-column-layout {
          position: relative;
          z-index: 10;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          max-width: 1400px;
          width: 100%;
          height: 100%;
          align-items: center;
        }

        /* Q&A Section (Left) */
        .qa-section {
          display: flex;
          flex-direction: column;
          justify-content: center;
          text-align: center;
          padding: 0 20px;
        }

        .hero-icon-container {
          width: 140px;
          height: 140px;
          background: rgba(30, 41, 59, 0.6);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 40px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.4);
          position: relative;
        }

        .hero-icon {
          font-size: 64px;
          color: #60a5fa;
        }

        .question-badge {
          position: absolute;
          bottom: -10px;
          right: -10px;
          width: 50px;
          height: 50px;
          background: #10b981;
          border: 4px solid #0f172a;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 24px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.4);
        }

        .tag-line {
          display: inline-block;
          background: rgba(59, 130, 246, 0.15);
          color: #60a5fa;
          font-size: 16px;
          font-weight: 600;
          padding: 10px 24px;
          border-radius: 30px;
          margin-bottom: 24px;
          border: 1px solid rgba(59, 130, 246, 0.3);
          letter-spacing: 2px;
        }

        .main-title {
          font-size: 64px;
          font-weight: 800;
          color: white;
          margin: 0 0 24px;
          letter-spacing: -1.5px;
        }

        .subtitle {
          font-size: 20px;
          color: #cbd5e1;
          max-width: 600px;
          margin: 0 auto 50px;
          line-height: 1.6;
        }

        .presentation-info {
          display: flex;
          gap: 30px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .info-card {
          background: rgba(30, 41, 59, 0.5);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 18px 36px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .info-card .icon {
          font-size: 28px;
          color: #60a5fa;
        }

        .info-card .label {
          color: #94a3b8;
          font-size: 15px;
        }

        .info-card .value {
          color: #e2e8f0;
          font-weight: 600;
          font-size: 18px;
        }

        /* Team Section (Right) */
        .team-section {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 0 20px;
          height: 100%;
        }

        .team-title {
          text-align: center;
          font-size: 36px;
          font-weight: 700;
          color: white;
          margin-bottom: 40px;
          position: relative;
        }

        .team-title::after {
          content: '';
          position: absolute;
          bottom: -12px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 4px;
          background: linear-gradient(to right, #3b82f6, #10b981);
          border-radius: 2px;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
          overflow-y: auto;
          padding-right: 8px;
        }

        .team-card {
          background: rgba(30, 41, 59, 0.4);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 16px;
          display: flex;
          align-items: center;
          transition: all 0.4s ease;
          box-shadow: 0 10px 20px rgba(0,0,0,0.2);
          position: relative;
          overflow: visible;
        }

        .team-card:hover {
          transform: translateY(-6px);
          background: rgba(30, 41, 59, 0.7);
          border-color: rgba(96, 165, 250, 0.4);
        }

        .avatar-wrapper {
          width: 70px;
          height: 70px;
          margin-right: 16px;
          flex-shrink: 0;
          margin-left: -10px; /* Half outside on the right side of the card */
          position: relative;
          z-index: 2;
        }

        .avatar {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid #0f172a;
          box-shadow: 0 8px 20px rgba(0,0,0,0.4),
                      0 0 20px rgba(59, 130, 246, 0.3);
        }

        .card-body {
          flex: 1;
          text-align: left;
        }

        .member-name {
          font-size: 17px;
          font-weight: 600;
          color: white;
          margin: 0 0 4px;
        }

        .member-position {
          font-size: 14px;
          color: #10b981;
          font-weight: 600;
          margin: 0 0 4px;
        }

        .member-designation {
          font-size: 13px;
          color: #cbd5e1;
          margin: 0 0 4px;
        }

        .member-roll {
          font-size: 12px;
          color: #94a3b8;
          margin: 0;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .two-column-layout {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .team-grid {
            grid-template-columns: repeat(3, 1fr);
          }
          .avatar-wrapper {
            margin-left: 0;
            margin-bottom: 12px;
          }
          .team-card {
            flex-direction: column;
            text-align: center;
          }
          .card-body {
            text-align: center;
          }
        }

        @media (max-width: 768px) {
          .main-title {
            font-size: 52px;
          }
          .team-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 480px) {
          .team-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default ThankYou;