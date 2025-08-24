import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const result = location.state?.result;

  console.log("ResultPage received data:", result); // Debug: Log received data

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="w-full max-w-lg bg-white rounded-lg shadow-lg p-6 text-center">
          <p className="text-red-500 text-lg">No result available. Please try again.</p>
          <button
            onClick={() => navigate("/upload")}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
          >
            Back to Upload
          </button>
        </div>
      </div>
    );
  }

  if (!result.status) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="w-full max-w-lg bg-white rounded-lg shadow-lg p-6 text-center">
          <p className="text-red-500 text-lg">{result.message || "Analysis failed. Please try again."}</p>
          <button
            onClick={() => navigate("/upload")}
            className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
          >
            Back to Upload
          </button>
        </div>
      </div>
    );
  }

  const data = result.data;

  // Ensure data is structured as expected
  const overall_score = data.overall_score ?? 0;
  const ats_score = data.ats_score ?? 0;
  const resume_score = data.resume_score ?? Math.round((overall_score + ats_score) / 2);
  const skills = data.skills || { extracted: [], matches: [], misses: [] };
  const tone_and_style = data.tone_and_style || { score: 0, feedback: "Not analyzed." };
  const content = data.content || { score: 0, feedback: "Not analyzed." };
  const structure = data.structure || { score: 0, feedback: "Not analyzed." };
  const project_categories = data.project_categories || [];
  const total_experience = data.total_experience || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gray-100 p-4"
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Resume Analysis Result
        </h2>
        <button
          onClick={() => navigate("/upload")}
          className="mb-6 bg-gray-300 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-400 transition"
        >
          Back to Upload
        </button>

        {/* Scores Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Overall Score</h3>
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
                  {overall_score}/100
                </span>
              </div>
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-blue-200">
                <div
                  style={{ width: `${overall_score}%` }}
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500"
                ></div>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">ATS Score</h3>
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-green-600 bg-green-200">
                  {ats_score}/100
                </span>
              </div>
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-green-200">
                <div
                  style={{ width: `${ats_score}%` }}
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-green-500"
                ></div>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Resume Score</h3>
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-purple-600 bg-purple-200">
                  {resume_score}/100
                </span>
              </div>
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-purple-200">
                <div
                  style={{ width: `${resume_score}%` }}
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-purple-500"
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Skills</h3>
            <p><strong>Extracted:</strong> {skills.extracted.join(", ") || "None"}</p>
            <p><strong>Matches:</strong> {skills.matches.join(", ") || "None"}</p>
            <p><strong>Misses:</strong> {skills.misses.join(", ") || "None"}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Tone and Style</h3>
            <p><strong>Score:</strong> {tone_and_style.score}/100</p>
            <p>{tone_and_style.feedback}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Content</h3>
            <p><strong>Score:</strong> {content.score}/100</p>
            <p>{content.feedback}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Structure</h3>
            <p><strong>Score:</strong> {structure.score}/100</p>
            <p>{structure.feedback}</p>
          </div>
        </div>

        {/* Other Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Project Categories</h3>
            <ul className="list-disc pl-5">
              {project_categories.length > 0 ? (
                project_categories.map((category, index) => (
                  <li key={index} className="text-gray-700">{category}</li>
                ))
              ) : (
                <li>No categories available.</li>
              )}
            </ul>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Total Experience</h3>
            <p>{total_experience} years</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ResultPage;