import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const History = () => {
  const [analyses, setAnalyses] = useState([]);
  const [expandedCard, setExpandedCard] = useState(null); // Track which card is expanded
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/analyses/")
      .then(res => setAnalyses(res.data))
      .catch(err => console.error("Error fetching analyses:", err));
  }, []);

  const toggleCard = (id) => {
    setExpandedCard(expandedCard === id ? null : id); // Toggle expand/collapse
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 p-4 sm:p-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 text-center">
          Resumind History
        </h2>
        <button
          onClick={() => navigate("/upload")}
          className="mb-6 bg-teal-500 text-white px-4 py-2 rounded-lg hover:bg-teal-600 transition text-sm sm:text-base w-full sm:w-auto"
        >
          Back to Upload
        </button>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {analyses.length === 0 ? (
            <p className="text-white text-center text-sm sm:text-base col-span-full">
              No analyses found. Upload a resume to start!
            </p>
          ) : (
            analyses.map(analysis => (
              <div
                key={analysis.id}
                className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 cursor-pointer transition-all duration-300 hover:shadow-2xl"
                onClick={() => toggleCard(analysis.id)}
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                  <div className="text-sm sm:text-base">
                    <p><strong>Resume ID:</strong> {analysis.resume}</p>
                    <p><strong>Job Title:</strong> {analysis.job_description}</p>
                    <p><strong>Overall Score:</strong> {analysis.result.overall_score}/100</p>
                    <p><strong>ATS Score:</strong> {analysis.result.ats_score}/100</p>
                    <p>
                      <strong>Analyzed At:</strong>{" "}
                      {new Date(analysis.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="mt-2 sm:mt-0">
                    <button
                      className="text-purple-600 hover:text-purple-800 font-semibold text-sm sm:text-base"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent card click from triggering
                        toggleCard(analysis.id);
                      }}
                    >
                      {expandedCard === analysis.id ? "Hide Details" : "Show Details"}
                    </button>
                  </div>
                </div>
                {expandedCard === analysis.id && (
                  <div className="mt-4 bg-gray-100 p-4 rounded-lg text-xs sm:text-sm max-h-64 overflow-y-auto">
                    <pre>{JSON.stringify(analysis.result, null, 2)}</pre>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default History;