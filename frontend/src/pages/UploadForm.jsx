import { useState, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UploadForm = () => {
  const [file, setFile] = useState(null);
  const [jobTitle, setJobTitle] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = useCallback(() => {
    const newErrors = {};
    if (!file) newErrors.file = "Please select a resume (PDF only).";
    else if (!file.name.endsWith(".pdf")) newErrors.file = "Only PDF files are allowed.";
    if (!jobTitle.trim()) newErrors.jobTitle = "Job title is required.";
    if (!jobDesc.trim()) newErrors.jobDescription = "Job description is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [file, jobTitle, jobDesc]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const formData = new FormData();
      formData.append("resume", file);
      formData.append("job_title", jobTitle);
      formData.append("job_description", jobDesc);

      try {
        setLoading(true);
        setErrors({});
        const res = await axios.post(
          "http://127.0.0.1:8000/api/resume/",
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
        console.log("API Response:", res.data);
        navigate("/result", { state: { result: res.data } });
      } catch (err) {
        console.error("API Error:", err.response?.data);
        setErrors({
          api: err.response?.data?.message || "Upload failed. Check backend server.",
        });
      } finally {
        setLoading(false);
      }
    },
    [file, jobTitle, jobDesc, validateForm, navigate]
  );

  const handleReset = useCallback(() => {
    setFile(null);
    setJobTitle("");
    setJobDesc("");
    setErrors({});
    document.getElementById("file-input").value = null;
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600">
        <div className="flex flex-col items-center animate-pulse">
          <svg
            className="animate-spin h-12 w-12 text-white mb-4"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            />
          </svg>
          <p className="text-lg font-semibold text-white">
            Analyzing Resume... Please wait
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 transform transition-all hover:shadow-2xl">
        <h2 className="text-3xl font-bold text-indigo-900 mb-6 text-center">
          AI Resume Analyzer
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job Title
            </label>
            <input
              type="text"
              placeholder="Enter job title"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition bg-gray-50 text-gray-800 placeholder-gray-400"
            />
            {errors.jobTitle && (
              <p className="text-red-500 text-sm mt-2">{errors.jobTitle}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job Description
            </label>
            <textarea
              placeholder="Enter job description"
              value={jobDesc}
              onChange={(e) => setJobDesc(e.target.value)}
              rows={5}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition bg-gray-50 text-gray-800 placeholder-gray-400 resize-y"
            />
            {errors.jobDescription && (
              <p className="text-red-500 text-sm mt-2">{errors.jobDescription}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Resume (PDF)
            </label>
            <input
              id="file-input"
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition bg-gray-50 text-gray-800 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-teal-100 file:text-teal-700 file:font-semibold hover:file:bg-teal-200"
            />
            {errors.file && (
              <p className="text-red-500 text-sm mt-2">{errors.file}</p>
            )}
          </div>

          {errors.api && (
            <p className="text-red-500 text-sm text-center">{errors.api}</p>
          )}

          <div className="flex justify-between gap-4">
            <button
              type="button"
              onClick={handleReset}
              className="flex-1 bg-gray-200 text-gray-800 px-4 py-3 rounded-lg hover:bg-gray-300 transition font-semibold disabled:opacity-50"
              disabled={loading}
            >
              Reset
            </button>
            <button
              type="submit"
              className="flex-1 bg-teal-500 text-white px-4 py-3 rounded-lg hover:bg-teal-600 transition font-semibold disabled:opacity-50 flex items-center justify-center"
              disabled={loading}
            >
              {loading ? (
                <svg
                  className="animate-spin h-5 w-5 mr-2 text-white"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8H4z"
                  />
                </svg>
              ) : null}
              {loading ? "Analyzing..." : "Analyze"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadForm;