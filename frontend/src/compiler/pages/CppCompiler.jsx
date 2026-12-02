import CompilerShell from "../../CompilerShell";
import Seo from "../seo/Seo";

export default function CppCompiler(props) {
  return (
    <>
    <Seo language="c++" />
    <CompilerShell language="cpp" {...props} />
    </>
  )
}
