import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/enquiry";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null); 

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  // basic client side validation before hitting the api
  function validate() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name should be at least 2 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter your phone number";
    } else if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid 10 digit phone number";
    }

    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatusMsg(null);

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatusMsg({
          type: "success",
          text: "You are registered! We will contact you soon with the joining details.",
        });
        setFormData({ name: "", email: "", phone: "" });
        setErrors({});
      } else {
        setStatusMsg({
          type: "error",
          text: data.message || "Something went wrong, please try again.",
        });
      }
    } catch (err) {
      setStatusMsg({
        type: "error",
        text: "Could not connect to the server. Please check if the backend is running.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="register" className="bg-gray-50 py-16">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-pink-500 px-6 py-6 text-white text-center">
            <h2 className="font-heading font-bold text-xl sm:text-2xl">
              Register for the Workshop
            </h2>
            <p className="text-purple-50 text-sm mt-1">
              Seats are limited, fill the form below to enroll
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                className={`w-full px-4 py-2.5 rounded-lg border outline-none focus:ring-2 focus:ring-brandPink/50 ${
                  errors.name ? "border-red-400" : "border-gray-300"
                }`}
              />
              {errors.name && (
                <p className="text-red-500 text-xs mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full px-4 py-2.5 rounded-lg border outline-none focus:ring-2 focus:ring-brandPink/50 ${
                  errors.email ? "border-red-400" : "border-gray-300"
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="10 digit mobile number"
                className={`w-full px-4 py-2.5 rounded-lg border outline-none focus:ring-2 focus:ring-brandPink/50 ${
                  errors.phone ? "border-red-400" : "border-gray-300"
                }`}
              />
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brandPink hover:bg-pink-600 disabled:bg-pink-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-full transition-colors flex items-center justify-center gap-2"
            >
              {loading && (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              )}
              {loading ? "Submitting..." : "Enroll Now"}
            </button>

            {statusMsg && (
              <p
                className={`text-sm text-center mt-2 ${
                  statusMsg.type === "success" ? "text-green-600" : "text-red-500"
                }`}
              >
                {statusMsg.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default RegistrationForm;
