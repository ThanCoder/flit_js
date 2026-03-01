import type { Widget } from "./widget";

export class Flit {
  private static currentApp: Widget | null = null;

  static runApp(rootId: string, app: Widget) {
    const root = document.getElementById(rootId);
    if (!root) return;

    // ၁။ အရင်ရှိနေတဲ့ Widget ကို သေချာ "နှုတ်ဆက်" (Dispose) လုပ်မယ်
    if (this.currentApp) {
      console.log("Engine: Cleaning up old widget tree...");
      this.deepDispose(this.currentApp);
    }

    // ၂။ Widget အသစ်ကို သိမ်းမယ်
    this.currentApp = app;

    // ၃။ UI ကို Render လုပ်မယ်
    root.innerHTML = "";
    root.appendChild(app.assemble());
  }

  // Engine ထဲမှာပဲ တစ်ခါတည်း သိမ်းထားလိုက်တဲ့ Deep Dispose logic
  private static deepDispose(widget: any) {
    if (!widget) return;

    // Widget ရဲ့ dispose() ကို ခေါ်မယ် (Observer တွေအတွက် အသက်ပဲ)
    if (typeof widget.dispose === "function") {
      widget.dispose();
    }

    // Recursively dispose children (Tree တစ်ခုလုံး ဆင်းသွားဖို့)
    // အကယ်၍ widget မှာ lastBuild သို့မဟုတ် props.children ရှိရင် လိုက်စစ်မယ်
    const children =
      widget.lastBuild ||
      (widget.props && (widget.props.children || widget.props.child));

    if (Array.isArray(children)) {
      children.forEach((c) => this.deepDispose(c));
    } else if (children) {
      this.deepDispose(children);
    }
  }
}
