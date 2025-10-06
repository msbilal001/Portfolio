// src/components/DetailsModal.jsx
import { X } from "lucide-react";

const DetailsModal = ({ close, data }) => {
  if (!data) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-[90%] md:w-[1000px] h-[600px] relative">
        {/* Close Button */}
        <button
          onClick={close}
          className="absolute top-1 right-1 hover:bg-gray-600 bg-black text-white rounded-full p-1"
        >
          <X size={24} />
        </button>

        {/* Modal Content */}
        <img
          src={data.poster}
          alt={data.title}
          className="w-full h-full object-cover rounded-md mb-4"
        />
        {/* <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {data.title || "Portfolio Item"}
        </h2>
        <p className="text-gray-600">
          {data.description ||
            "This is the detailed view of the selected portfolio item."}
        </p> */}
      </div>
    </div>
  );
};

export default DetailsModal;
