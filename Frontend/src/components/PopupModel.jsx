import React from "react";
import ReactDOM from "react-dom";

const PopupModal = ({ children, onClose }) => {
  return ReactDOM.createPortal(
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white w-[90%] max-w-xl p-6 rounded shadow-lg overflow-y-auto max-h-[80vh] relative">
        {children}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-red-500 text-lg"
        >
          ✖
        </button>
      </div>
    </div>,
    document.body
  );
};

export default PopupModal;
