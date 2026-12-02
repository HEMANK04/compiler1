import CompilerShell from "../../CompilerShell";
import Seo from "../seo/Seo";

export default function JavaScriptCompiler(props) {
  return(
    <>
    <Seo language="JavaScript" />
     <CompilerShell language="javascript" {...props} />;
    </>
  )
}
