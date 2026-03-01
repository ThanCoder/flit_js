import type { Widget } from "./widget";

export class Flit {
  static runApp(rootId: string, app: Widget) {
    const root = document.getElementById(rootId);
    if (!root) return;
    root.innerHTML = "";
    root.appendChild(app.assemble());
  }
}
