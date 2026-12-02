import "./App.css";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { LANG_ROUTES } from "./compiler/langRoutes";

import PythonCompiler from "./compiler/pages/PythonCompiler";
import JavaScriptCompiler from "./compiler/pages/JavaScriptCompiler";
import JavaCompiler from "./compiler/pages/JavaCompiler";
import CppCompiler from "./compiler/pages/CppCompiler";

function App() {
  const navigate = useNavigate();
  const go = (id) => navigate(LANG_ROUTES[id]);

  return (
    <Routes>
      <Route path="/online-python-compiler"     element={<PythonCompiler     onSelectLanguage={go} />} />
      <Route path="/online-javascript-compiler" element={<JavaScriptCompiler onSelectLanguage={go} />} />
      <Route path="/online-java-compiler"       element={<JavaCompiler       onSelectLanguage={go} />} />

      <Route path="/online-cpp-compiler"        element={<CppCompiler        onSelectLanguage={go} />} />
      <Route path="*" element={<Navigate to="/online-java-compiler" replace />} />
    </Routes>
  );
}
export default App;