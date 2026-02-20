export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-50">
      <style>{`
        @keyframes spin-pulse {
          0% {
            transform: rotate(0deg);
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
          100% {
            transform: rotate(360deg);
            opacity: 1;
          }
        }
        
        @keyframes spin-reverse {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(-360deg);
          }
        }

        .spinner-container {
          position: relative;
          width: 80px;
          height: 80px;
        }

        .spinner-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          border: 3px solid transparent;
          border-top-color: #3b82f6;
          border-right-color: #3b82f6;
          border-radius: 50%;
          animation: spin-pulse 1.5s linear infinite;
        }

        .spinner-ring:nth-child(2) {
          width: 60px;
          height: 60px;
          top: 10px;
          left: 10px;
          border-top-color: #10b981;
          border-bottom-color: #10b981;
          animation: spin-reverse 2s linear infinite;
        }

        .spinner-ring:nth-child(3) {
          width: 40px;
          height: 40px;
          top: 20px;
          left: 20px;
          border-left-color: #f59e0b;
          border-bottom-color: #f59e0b;
          animation: spin-pulse 2.5s linear infinite reverse;
        }

        .spinner-dot {
          position: absolute;
          width: 8px;
          height: 8px;
          background: #06b6d4;
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          animation: spin-pulse 1s linear infinite;
        }
      `}</style>
      <div className="spinner-container">
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-ring"></div>
        <div className="spinner-dot"></div>
      </div>
    </div>
  );
}
