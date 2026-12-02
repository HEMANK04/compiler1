// react-router-dom v6 — /compiler ke andar 4 alag routes.
// Router nahi use karte to CompilerStandalone.jsx le lo.

import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import PythonCompiler from "./compiler/pages/PythonCompiler";
import JavaScriptCompiler from "./compiler/pages/JavaScriptCompiler";
import JavaCompiler from "./compiler/pages/JavaCompiler";
import CppCompiler from "./compiler/pages/CppCompiler";
import { LANG_ROUTES } from "../langRoutes";
export default function CompilerRoutes() {
  const navigate = useNavigate();
  const go = (id) => navigate(LANG_ROUTES[id]);

  return (
    <Routes>
      <Route path="python"     element={<PythonCompiler     onSelectLanguage={go} />} />
      <Route path="javascript" element={<JavaScriptCompiler onSelectLanguage={go} />} />
      <Route path="java"       element={<JavaCompiler       onSelectLanguage={go} />} />
      <Route path="cpp"        element={<CppCompiler        onSelectLanguage={go} />} />
      <Route index element={<Navigate to="java" replace />} />
    </Routes>
  );
}

// App.jsx me:
// <Route path="/compiler/*" element={<CompilerRoutes />} />
