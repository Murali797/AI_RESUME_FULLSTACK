import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Home from "./pages/Home";
import UploadForm from "./pages/UploadForm";
import ResultPage from "./pages/ResultPage";
import History from "./pages/History";

export default function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<UploadForm />} />
        <Route path="/result" element={<ResultPage />} />
        <Route path="/history" element={<History />} />
        <Route
          path="*"
          element={
            <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-red-500">404 - Route Not Found</h2>
                <p>The requested route does not exist.</p>
              </div>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}