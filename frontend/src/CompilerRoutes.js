// react-router-dom v6 wiring — /compiler pe 4 alag routes.
// Agar tumhare app me router nahi hai to CompilerStandalone.jsx use karo.

import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import PythonCompiler from "./compiler/pages/PythonCompiler";
import JavaScriptCompiler from "./compiler/pages/JavaScriptCompiler";
import JavaCompiler from "./compiler/pages/JavaCompiler";
import CppCompiler from "./compiler/pages/CppCompiler";

export default function CompilerRoutes() {
  const navigate = useNavigate();
  const go = (id) => navigate(`/online-compiler/${id}`);

  return (
    <Routes>
      <Route path="python"     element={<PythonCompiler     onSelectLanguage={go} />} />
      <Route path="javascript" element={<JavaScriptCompiler onSelectLanguage={go} />} />
      <Route path="java"       element={<JavaCompiler       onSelectLanguage={go} />} />
      <Route path="cpp"        element={<CppCompiler        onSelectLanguage={go} />} />
      <Route index element={<Navigate to="python" replace />} />
    </Routes>
  );
}

// App.jsx me:
// <Route path="/compiler/*" element={<CompilerRoutes />} />