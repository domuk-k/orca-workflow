import { createRoot } from "react-dom/client";
import { frameServices } from "./frame-services";
import { PanelRoot } from "./panel-root";

const element = document.getElementById("root");
if (!element) throw new Error("The workflow panel root element is missing.");
try {
  const services = frameServices();
  const root = createRoot(element);
  root.render(<PanelRoot catalog={services} openLink={services.openLink} />);
  window.addEventListener("pagehide", () => root.unmount(), { once: true });
} catch {
  element.setAttribute("role", "alert");
  element.textContent = "Could not open the workflow panel. Reopen it in Orca.";
}
