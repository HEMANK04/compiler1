/*  src/compiler/seo/seoConfig.js
 *  Har language ka SEO data ek hi jagah.
 *  getSeo() kabhi undefined nahi lautata — isliye .slug par crash nahi hoga.
 */

export const SITE = "https://uncodemy.com";

/* Contact emails — ek hi jagah. JSON-LD (Organization.contactPoint) me jaate hain. */
export const CONTACTS = {
  admin: "info@uncodemy.com",
  account: "udit@uncodemy.com",
};
export const BASE_PATH = "/online";
export const BASE_COM = "-compiler";

/* LANG_LIST me agar id kuch aur hai to yahan map kar do.
   Example: agar tumhare languages.js me id "c++" ya "js" hai. */
export const ALIASES = {
  "c++": "cpp",
  cplusplus: "cpp",
  js: "javascript",
  node: "javascript",
  nodejs: "javascript",
  py: "python",
  python3: "python",
};

export const SEO = {
  python: {
    slug: "python",
    name: "Python",
    h1: "Online Python Compiler",
    title: "Online Python Compiler – Run Python 3 Code Instantly | Uncodemy",
    description:
      "Write, run aur debug Python 3 code seedha browser me. Free online Python compiler with instant output, syntax highlighting aur zero installation.",
    intro:
      "Python 3.11 sandbox — 128MB memory, 10 second timeout. Signup ki zaroorat nahi.",
    faqs: [
      ["Kya ye Python compiler free hai?", "Haan, bilkul free hai aur koi signup nahi chahiye."],
      ["Konsa Python version chalta hai?", "Python 3.11 ki official Docker image."],
      ["Kya main libraries import kar sakta hoon?", "Standard library poori available hai. Third-party packages abhi support nahi hain."],
    ],
  },

  javascript: {
    slug: "javascript",
    name: "JavaScript",
    h1: "Online JavaScript Compiler",
    title: "Online JavaScript Compiler – Run JS (Node 20) Online | Uncodemy",
    description:
      "Free online JavaScript compiler. Node.js 20 par JS code likho, run karo aur output turant dekho — bina kuch install kiye.",
    intro:
      "Node.js 20 runtime — console.log ka output seedha right pane me aata hai.",
    faqs: [
      ["Ye browser JS hai ya Node?", "Node.js 20 server par chalta hai, isliye DOM available nahi hota."],
      ["Kya async/await chalega?", "Haan, top-level await sameet modern ES features supported hain."],
      ["npm packages install kar sakte hain?", "Nahi, sandbox me sirf built-in Node modules milte hain."],
    ],
  },

  java: {
    slug: "java",
    name: "Java",
    h1: "Online Java Compiler",
    title: "Online Java Compiler – Compile & Run Java 17 Online | Uncodemy",
    description:
      "Java 17 code online compile aur run karo. Free Java compiler with automatic class detection, instant output aur no setup.",
    intro:
      "OpenJDK 17 — file ka naam tumhare public class se automatic ban jata hai.",
    faqs: [
      ["Class ka naam kya rakhna hoga?", "Kuch bhi — file name automatically public class se pick ho jata hai."],
      ["Konsa JDK version hai?", "OpenJDK 17 (LTS)."],
      ["Kya multiple classes ek file me rakh sakte hain?", "Haan, bas ek hi class public honi chahiye."],
    ],
  },

  cpp: {
    slug: "cpp",
    name: "C++",
    h1: "Online C++ Compiler",
    title: "Online C++ Compiler – Run C++ (GCC) Code Online | Uncodemy",
    description:
      "Free online C++ compiler powered by GCC. C++17 code likho, compile karo aur output turant dekho — browser me hi.",
    intro:
      "GCC ke saath C++17 — compile aur execute dono ek click me.",
    faqs: [
      ["Konsa C++ standard support hai?", "C++17 by default, GCC ke through."],
      ["STL use kar sakte hain?", "Haan, poori standard template library available hai."],
      ["Compile errors kahan dikhte hain?", "Right side ke output pane me stderr ke roop me."],
    ],
  },
};

/* ── safe accessors ──────────────────────────────────── */

const fallback = (id = "code") => ({
  slug: String(id),
  name: String(id),
  h1: `Online ${id} Compiler`,
  title: `Online ${id} Compiler | Uncodemy`,
  description: `Online ${id} compiler — code likho, run karo aur output turant dekho.`,
  intro: "",
  faqs: [],
});

/** Kabhi undefined nahi lautata. */
export function getSeo(id) {
  if (!id) return fallback();
  const key = SEO[id] ? id : ALIASES[id];
  const data = SEO[key];

  if (!data) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `[seo] "${id}" ke liye koi entry nahi mili. ` +
        `Available keys: ${Object.keys(SEO).join(", ")}. ` +
        `Ya to seoConfig.js me add karo, ya ALIASES me map karo.`
      );
    }
    return fallback(id);
  }
  return data;
}

export const canonicalFor = (id) =>
  `${SITE}${BASE_PATH}-${getSeo(id).slug}${BASE_COM}`;