import React, { useState } from "react";

function CoderLogin({ onFormSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    techStack: "",
    jobType: "",
    email: "",
  });

  const changeHandler = (evt) => {
    setFormData((previousData) => ({
      ...previousData,
      [evt.target.name]: evt.target.value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.name || !formData.techStack || !formData.email) {
      alert("Please fill all required fields.");
    } else if (onFormSubmit) {
      onFormSubmit(formData);
      console.log("formdata is :", formData);
    }
    // setTimeout(() => {
    //   window.location.reload(true);
    // }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Coder Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Name
            </label>
            <input
              placeholder="Enter your name"
              type="text"
              name="name"
              id="name"
              onChange={changeHandler}
              value={formData.name}
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              onChange={changeHandler}
              value={formData.email}
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
            />
          </div>

          {/* TeckStack */}
          <div>
            <label
              htmlFor="techStack"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Company
            </label>
            <input
              type="text"
              name="techStack"
              id="techStack"
              placeholder="Enter your teck stack"
              onChange={changeHandler}
              value={formData.techStack}
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
            />
          </div>

          {/* Job Type */}
          <div>
            <label
              htmlFor="jobType"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Job Type
            </label>
            <select
              name="jobType"
              id="jobType"
              onChange={changeHandler}
              value={formData.jobType}
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
            >
              <option value="">Select Jobtype</option>
              <option value="Freelance">Freelance</option>
              <option value="Self Employed">Self Employed</option>
              <option value="Employee">Employee</option>
            </select>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="w-full bg-indigo-500 text-white font-medium py-2 rounded-lg shadow-md hover:bg-indigo-600 transition duration-200"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CoderLogin;
