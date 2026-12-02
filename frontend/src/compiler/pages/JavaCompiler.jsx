import CompilerShell from "../../CompilerShell";
import Seo from "../seo/Seo";

export default function JavaCompiler(props) {
  return (
    <>
    <Seo language="java" />
    <CompilerShell language="java" {...props} />
    </>
  )
}
