import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Home = () => {
  const navigate = useNavigate();

  // Variants for feature cards staggered animation
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.3, duration: 0.7, ease: "easeOut" },
    }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-3xl relative z-10"
      >
        {/* Floating Title */}
        <motion.h1
          className="text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          AI Resume Analyzer
        </motion.h1>

        <p className="text-lg md:text-xl text-gray-100 mb-8">
          Supercharge your job applications with our AI-powered resume analysis.
          Get detailed feedback on ATS compatibility, skills matching, tone,
          content, and more—all tailored to your dream job.
        </p>

        {/* Button with bounce animation */}
        <motion.button
          onClick={() => navigate("/upload")}
          className="bg-teal-500 text-white px-8 py-4 cursor-pointer rounded-lg font-semibold text-lg hover:bg-teal-600"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          Analyze Your Resume Now
        </motion.button>
      </motion.div>

      {/* Features Section with staggered cards */}
      <motion.div
        initial="hidden"
        animate="visible"
        className="mt-16 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10"
      >
        {[
          {
            title: "ATS Optimization",
            desc: "Ensure your resume passes Applicant Tracking Systems with a high ATS score and keyword matching.",
          },
          {
            title: "Detailed Feedback",
            desc: "Get insights on skills, tone, content, and structure to make your resume stand out.",
          },
          {
            title: "Tailored Analysis",
            desc: "Match your resume to specific job descriptions for personalized recommendations.",
          },
        ].map((card, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={cardVariants}
            className="bg-white rounded-2xl shadow-xl p-6 text-center transform transition-all hover:shadow-2xl hover:-translate-y-2"
            whileHover={{ scale: 1.05 }}
          >
            <h3 className="text-xl font-semibold text-indigo-900 mb-3">
              {card.title}
            </h3>
            <p className="text-gray-600">{card.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Home;
