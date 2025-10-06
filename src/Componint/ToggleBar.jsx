import React, { useState } from "react";
import { X, Menu } from "lucide-react";

const ToggleBar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Toggle Button (Visible always) */}
      {open ? (
        <button
          onClick={() => setOpen(false)}
          className="fixed top-4 right-4 z-50 bg-[#FFB400] p-3 rounded-full shadow-lg text-white"
        >
          <X size={25} />
        </button>
      ) : (
        <button
          onClick={() => setOpen(!open)}
          className="fixed top-4 right-4 z-50 bg-[#FFB400] p-3 rounded-full shadow-lg"
        >
          <Menu size={25} className="text-white" />
        </button>
      )}

      {/* Overlay + Sidebar */}
      {open && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40">
          <div
            className={`fixed top-0 right-0 h-full w-[80%] sm:w-[300px] bg-white shadow-2xl p-6 flex flex-col items-start justify-between transform transition-transform duration-300 ${
              open ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* Header with Close Button */}
            <div className="w-full flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Menu</h2>
            </div>

            {/* Menu Links */}
            <nav className="flex flex-col gap-4 w-full">
              <a
                href="#home"
                className="text-gray-700 text-lg font-medium hover:text-[#FFB400]"
                onClick={() => setOpen(false)}
              >
                Home
              </a>
              <a
                href="#services"
                className="text-gray-700 text-lg font-medium hover:text-[#FFB400]"
                onClick={() => setOpen(false)}
              >
                Services
              </a>
              <a
                href="#portfolio"
                className="text-gray-700 text-lg font-medium hover:text-[#FFB400]"
                onClick={() => setOpen(false)}
              >
                Portfolio
              </a>
              <a
                href="#contact"
                className="text-gray-700 text-lg font-medium hover:text-[#FFB400]"
                onClick={() => setOpen(false)}
              >
                Contact
              </a>
            </nav>

            {/* Footer / Bottom Section */}
            <div className="w-full mt-auto">
              <p className="text-sm text-gray-500">© 2025 Your Name</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ToggleBar;
