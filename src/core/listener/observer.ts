import { Widget } from "../interfaces/widget";
import type { Signal } from "./signal";

export class Observer extends Widget {
  private element?: HTMLElement;

  private unsubs: (() => void)[] = [];

  constructor(
    private signals: Signal<any>[],
    private builder: () => Widget,
  ) {
    super();
    // Signal တွေထဲက တစ်ခုခု ပြောင်းတာနဲ့ Re-build လုပ်ဖို့ subscribe လုပ်မယ်
    // Subscribe လုပ်တဲ့အခါ ရလာတဲ့ cleanup function တွေကို Array ထဲ ထည့်သိမ်းရမယ်
    this.unsubs = this.signals.map((s) => s.subscribe(() => this.rebuild()));
  }

  private rebuild() {
    if (this.element && this.element.parentElement) {
      const newElement = this.builder().assemble();
      this.element.parentElement.replaceChild(newElement, this.element);
      this.element = newElement;
    }
  }

  // ဒါက အသက်ပဲ!
  public dispose(): void {
    console.log("Observer is cleaning up subscriptions...");
    this.unsubs.forEach((unsub) => unsub());
    this.unsubs = [];
  }

  build(): HTMLElement {
    const widget = this.builder();

    // ဒီနေရာမှာ widget ကို သိမ်းထားမှ Navigator က
    // Observer ကို dispose လုပ်ပြီးတာနဲ့ သူ့အောက်က child တွေကိုပါ လိုက်ဖျက်လို့ရမှာပါ
    this.lastBuild = widget;

    this.element = widget.assemble();
    return this.element;
  }
}
export const observer = (
  signals: Signal<any>[],
  builder: () => Widget,
): Widget => new Observer(signals, builder);
