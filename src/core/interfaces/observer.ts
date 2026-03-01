import { Widget } from "./widget";
import type { Signal } from "./signal";

export class Observer extends Widget {
  private element?: HTMLElement;

  constructor(
    private signals: Signal<any>[],
    private builder: () => Widget,
  ) {
    super();
    // Signal တွေထဲက တစ်ခုခု ပြောင်းတာနဲ့ Re-build လုပ်ဖို့ subscribe လုပ်မယ်
    this.signals.forEach((s) => s.subscribe(() => this.rebuild()));
  }

  private rebuild() {
    if (this.element && this.element.parentElement) {
      const newElement = this.builder().assemble();
      this.element.parentElement.replaceChild(newElement, this.element);
      this.element = newElement;
    }
  }

  build(): HTMLElement {
    const widget = this.builder();
    this.element = widget.assemble();
    return this.element;
  }
}
export const observer = (
  signals: Signal<any>[],
  builder: () => Widget,
): Widget => new Observer(signals, builder);
