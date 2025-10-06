import React, { useState } from "react";
import Button from "./Button";
import { CheckCircle } from "lucide-react"; // ✅ Lucide icon

const Form = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showCheck, setShowCheck] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // show loader first
    setIsSubmitted(true);

    // show check after 1.5s
    setTimeout(() => {
      setShowCheck(true);
    }, 1500);

    // hide message and reset form after 3s
    setTimeout(() => {
      setIsSubmitted(false);
      setShowCheck(false);
      setFormData({
        fullName: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 3000);
  };

  return (
    <div className="bg-white p-5 text-start rounded-md">
      {isSubmitted ? (
        <div className="flex flex-col items-center justify-center h-[400px] text-center transition-all duration-500">
          {!showCheck ? (
            // 🔄 Loader Animation
            <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mb-4"></div>
          ) : (
            // ✅ Success Icon Animation
            <CheckCircle className="text-green-500 w-16 h-16 mb-3 animate-bounce" />
          )}
          <h2
            className={`text-lg font-semibold text-green-600 transition-opacity duration-500 ${
              showCheck ? "opacity-100" : "opacity-50"
            }`}
          >
            {showCheck
              ? "Your data has been submitted successfully!"
              : "Submitting..."}
          </h2>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <label className="font-bold">
            Your Full Name <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full h-[40px] bg-[#F0F0F6] px-3 my-2 outline-none border-none"
          />

          <label className="font-bold my-3">
            Your Email <span className="text-red-600">*</span>
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full h-[40px] bg-[#F0F0F6] px-3 my-2 outline-none border-none"
          />

          <label className="font-bold my-3">
            Subject <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            name="subject"
            placeholder="Enter Subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full h-[40px] bg-[#F0F0F6] px-3 my-2 outline-none border-none"
          />

          <label className="font-bold my-3">Message</label>
          <textarea
            name="message"
            placeholder="Enter Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full bg-[#F0F0F6] px-2 h-[200px] my-2 outline-none border-none"
          ></textarea>

          <Button name="Submit" type="submit" />
        </form>
      )}
    </div>
  );
};

export default Form;
