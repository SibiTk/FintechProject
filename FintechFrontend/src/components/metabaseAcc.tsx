import React from 'react';

interface MetabasePayProps {
  show: boolean;
  onClose: () => void;
}

const MetabaseModal: React.FC<MetabasePayProps> = ({ show, onClose }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <div className="relative bg-[#223649] rounded-lg shadow-lg w-[90vw] max-w-4xl p-2">
        <button
          className="absolute top-2 right-2 text-white hover:text-[#90adcb] text-2xl"
          onClick={onClose}
        >
          &times;
        </button>
        <iframe
          src="http://localhost:3000/public/question/e692c847-e5a1-4ee3-94c3-32018f7a505a"
          title="Account Management Dashboard"
          width="100%"
          height="600"
          style={{
            backgroundColor: "#223649",
            border: "none",
            borderRadius: "12px",
          }}
          allowTransparency={true}
        />
          <iframe
          src="http://localhost:3000/public/question/e692c847-e5a1-4ee3-94c3-32018f7a505a"
          title="payment-wizard"
          width="100%"
          height="600"
          style={{
            backgroundColor: "#223649",
            border: "none",
            borderRadius: "12px",
          }}
          allowTransparency={true}
        />
         <iframe
          src="http://localhost:3000/public/question/e692c847-e5a1-4ee3-94c3-32018f7a505a"
          title="real-time-transaction"
          width="100%"
          height="600"
          style={{
            backgroundColor: "#223649",
            border: "none",
            borderRadius: "12px",
          }}
          allowTransparency={true}
        />
      </div>
    </div>
  );
};

export default MetabaseModal;
