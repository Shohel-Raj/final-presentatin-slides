import React from 'react';

const SystemArchitecture = () => {
  return (
    <div className="slide-container">
      {/* Background */}
      <div className="bg-grid"></div>
      <div className="glow-spot"></div>

      {/* Header */}
      <div className="header">
        <h1 className="title">System Architecture</h1>
        <p className="subtitle">MERN Stack Data Flow &amp; Integration</p>
      </div>

      {/* Diagram Wrapper */}
      <div className="diagram-container">
        {/* SVG Connections */}
        <svg className="svg-connections" viewBox="0 0 1100 500">
          <defs>
            <marker id="arrowhead" markerHeight="7" markerWidth="10" orient="auto" refX="9" refY="3.5">
              <polygon fill="#64748b" points="0 0, 10 3.5, 0 7"></polygon>
            </marker>
          </defs>

          {/* Frontend to Backend (Request) */}
          <path className="solid-line" d="M 280 240 L 400 240" markerEnd="url(#arrowhead)"></path>

          {/* Backend to Frontend (Response) */}
          <path className="solid-line" d="M 400 260 L 280 260" markerEnd="url(#arrowhead)"></path>

          {/* Backend to Database */}
          <path className="solid-line" d="M 680 250 L 820 250" markerEnd="url(#arrowhead)"></path>

          {/* Database to Backend */}
          <path className="solid-line" d="M 820 250 L 680 250" markerEnd="url(#arrowhead)"></path>

          {/* Auth to Frontend */}
          <path className="connection-line" d="M 440 80 C 260 80, 260 120, 240 160" markerEnd="url(#arrowhead)"></path>

          {/* Backend to Auth */}
          <path className="connection-line" d="M 550 160 L 550 130" markerEnd="url(#arrowhead)"></path>
        </svg>

        {/* Flow Labels */}
        <div className="flow-label label-req">HTTP / REST API</div>
        <div className="flow-label label-res">JSON Response</div>
        <div className="flow-label label-query">Express Queries</div>
        <div className="flow-label" style={{ top: '15%', left: '30%' }}>ID Token</div>
        <div className="flow-label" style={{ top: '30%', left: '51%' }}>Verify Token</div>

        {/* Boxes */}
        {/* Auth Box */}
        <div className="arch-box box-auth">
          <i className="devicon-firebase-plain box-icon c-firebase" style={{ fontSize: '36px' }}></i>
          <h3 className="box-title">Firebase Auth</h3>
          <p className="box-desc">Handles user authentication &amp; secure tokens</p>
        </div>

        {/* Frontend Box */}
        <div className="arch-box box-frontend">
          <i className="devicon-react-original box-icon c-react"></i>
          <h3 className="box-title">Frontend (UI)</h3>
          <p className="box-desc">React.js Client<br />Interactive Dashboard &amp; Forms</p>
        </div>

        {/* Backend Box */}
        <div className="arch-box box-backend">
          <div className="flex gap-4 mb-4 justify-center">
            <i className="devicon-nodejs-plain box-icon c-node" style={{ margin: 0, fontSize: '40px' }}></i>
            <i className="devicon-express-original box-icon text-white" style={{ margin: 0, fontSize: '40px' }}></i>
          </div>
          <h3 className="box-title">Backend API</h3>
          <p className="box-desc">Node.js + Express Server<br />Business Logic &amp; Validation</p>
        </div>

        {/* Database Box */}
        <div className="arch-box box-database">
          <i className="devicon-mongodb-plain box-icon c-mongo"></i>
          <h3 className="box-title">Database</h3>
          <p className="box-desc">MongoDB Atlas<br />Stores Users, Books &amp; Logs</p>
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
          flex-direction: column;
          align-items: center;
          padding: 40px;
          box-sizing: border-box;
        }

        /* Background Effects */
        .bg-grid {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          z-index: 0;
        }
        
        .glow-spot {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, rgba(15, 23, 42, 0) 70%);
          z-index: 0;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        /* Header */
        .header {
          z-index: 10;
          text-align: center;
          margin-bottom: 20px;
        }
        .title {
          font-family: 'Poppins', sans-serif;
          font-size: 42px;
          font-weight: 700;
          color: #f8fafc;
          margin-bottom: 8px;
        }
        .subtitle {
          font-size: 18px;
          color: #94a3b8;
        }

        /* Diagram Container */
        .diagram-container {
          flex: 1;
          width: 100%;
          max-width: 1100px;
          position: relative;
          z-index: 10;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-top: 20px;
        }

        /* Connecting Lines (SVG) */
        .svg-connections {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }
        
        /* Box Styles */
        .arch-box {
          background-color: rgba(30, 41, 59, 0.8);
          border-radius: 16px;
          padding: 24px;
          width: 260px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
          position: absolute;
          z-index: 2;
          transition: transform 0.3s ease;
        }

        .arch-box:hover {
          transform: translateY(-5px);
          background-color: rgba(30, 41, 59, 0.95);
        }

        .box-icon {
          font-size: 48px;
          margin-bottom: 16px;
          filter: drop-shadow(0 0 10px rgba(255,255,255,0.1));
        }

        .box-title {
          font-family: 'Poppins', sans-serif;
          font-weight: 600;
          font-size: 18px;
          color: #fff;
          margin-bottom: 8px;
        }

        .box-desc {
          font-size: 13px;
          color: #94a3b8;
          line-height: 1.4;
        }

        /* Specific Positions */
        .box-frontend {
          top: 50%;
          left: 0;
          transform: translateY(-50%);
          border-top: 4px solid #61DAFB;
        }
        .box-frontend:hover { 
          transform: translateY(-55%); 
        }

        .box-backend {
          top: 55%;
          left: 50%;
          transform: translate(-50%, -50%);
          border-top: 4px solid #68a063;
        }
        .box-backend:hover { 
          transform: translate(-50%, -55%); 
        }

        .box-database {
          top: 50%;
          right: 0;
          transform: translateY(-50%);
          border-top: 4px solid #47A248;
        }
        .box-database:hover { 
          transform: translateY(-55%); 
        }

        .box-auth {
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          width: 220px;
          padding: 16px;
          border-top: 4px solid #FFCA28;
          background-color: rgba(30, 41, 59, 0.9);
        }
        .box-auth:hover { 
          transform: translateX(-50%) translateY(-5px); 
        }

        /* Flow Labels */
        .flow-label {
          position: absolute;
          background-color: #1e293b;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-family: 'Roboto Mono', monospace;
          color: #cbd5e1;
          border: 1px solid rgba(255, 255, 255, 0.1);
          z-index: 3;
          white-space: nowrap;
        }

        .label-req { top: 44%; left: 28%; }
        .label-res { top: 54%; left: 28%; }
        .label-query { top: 48%; right: 28%; }

        /* Animations */
        @keyframes pulse-line {
          0% { stroke-dashoffset: 20; }
          100% { stroke-dashoffset: 0; }
        }

        .connection-line {
          fill: none;
          stroke: #475569;
          stroke-width: 2;
          stroke-dasharray: 5;
          animation: pulse-line 1s linear infinite;
        }

        .solid-line {
          fill: none;
          stroke: #334155;
          stroke-width: 2;
        }

        /* Component Icons Colors */
        .c-react { color: #61DAFB; }
        .c-node { color: #68a063; }
        .c-mongo { color: #47A248; }
        .c-firebase { color: #FFCA28; }

        html, body { height: 100%; margin: 0; }
        `}
      </style>
    </div>
  );
};

export default SystemArchitecture;