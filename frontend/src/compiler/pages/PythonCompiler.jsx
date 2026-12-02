import CompilerShell from "../../CompilerShell";
import Seo from "../seo/Seo";

export default function PythonCompiler(props) {
 return (
  <>
  <Seo language="python" />
 <CompilerShell language="python" {...props} />;
  </>
 )

}
