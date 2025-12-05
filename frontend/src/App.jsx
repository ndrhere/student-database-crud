import { Routes, Route } from "react-router-dom";
import StudentListPage from "./pages/StudentListPage.jsx";
import StudentPage from "./pages/StudentPage.jsx";

function App() {
  return (
    <div className="min-h-screen bg-base-200 transition-colors duration-300">
      <Routes>
        <Route path="/" element={<StudentListPage />}></Route>
        <Route path="/student" element={<StudentPage />}></Route>
        <Route path="/student/:id" element={<StudentPage />}></Route>
      </Routes>
    </div>
  );
}

export default App;
