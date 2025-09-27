import { createInertiaApp } from "@inertiajs/react";
import { createRoot } from "react-dom/client";
import "./index.css";

// Fonction pour résoudre les composants de page dynamiquement
const resolvePageComponent = async (
  name: string,
  pages: Record<string, () => Promise<any>>
) => {
  const page = pages[`./pages/${name}.tsx`];

  if (!page) {
    throw new Error(`Page "${name}" non trouvée`);
  }

  const module = await page();
  return module.default;
};

const appName =
  window.document.getElementsByTagName("title")[0]?.innerText || "React App";

const pages = import.meta.glob("./pages/**/*.tsx");
console.log("Pages disponibles :", Object.keys(pages));

createInertiaApp({
  title: (title) => `${title} - ${appName}`,
  resolve: (name) =>
    resolvePageComponent(name, import.meta.glob("./pages/**/*.tsx")),
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />);
  },
  progress: {
    color: "#4B5563",
  },
});
