// Bina router ke — rail click par bas state badalti hai.

import { useState } from "react";
import CompilerShell from "../CompilerShell";

export default function CompilerStandalone({ defaultLanguage = "java", defaultDark = false }) {
  const [language, setLanguage] = useState(defaultLanguage);
  return (
    <CompilerShell
      language={language}
      onSelectLanguage={setLanguage}
      defaultDark={defaultDark}
    />
  );
}
