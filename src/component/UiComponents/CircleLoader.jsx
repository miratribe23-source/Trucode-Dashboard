 import React from "react";

const CircleLoader = () => {
  return (
    <>
      <style>{`
        .loader {
          width: 15px;
          aspect-ratio: 1;
          border-radius: 50%;
          clip-path: inset(-45px);
          box-shadow: -60px 15px, -60px 15px, -60px 15px;
          transform: translateY(-15px);
          animation: l19 1s infinite linear;
        }

        @keyframes l19 { 
          16.67% { box-shadow: -60px 15px, -60px 15px, 19px 15px; }
          33.33% { box-shadow: -60px 15px, 0px 15px, 19px 15px; }
          40%, 60% { box-shadow: -19px 15px, 0px 15px, 19px 15px; }
          66.67% { box-shadow: -19px 15px, 0px 15px, 60px 15px; }
          83.33% { box-shadow: -19px 15px, 60px 15px, 60px 15px; }
          100% { box-shadow: 60px 15px, 60px 15px, 60px 15px; }
        }

        .loader-container {
          height: 100vh;       /* Full viewport height */
          width: 70vw;        /* Full viewport width */
          display: flex;
          justify-content: center;
          align-items: center;
        }
      `}</style>

      <div className="loader-container">
        <div className="loader"></div>
      </div>
    </>
  );
};

export default CircleLoader;
