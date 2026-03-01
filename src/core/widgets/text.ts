import { Signal } from "../interfaces/signal";
import { Widget } from "../interfaces/widget";

export class TextWidget extends Widget {
  private ele?: HTMLElement; // DOM element ကို သိမ်းထားဖို့ reference

  constructor(private value: string | Signal<String>) {
    super();
    if (value instanceof Signal) {
      value.subscribe(() => {
        this.updateText();
      });
    }
  }

  private updateText() {
    if (!this.ele) return;
    const newValue =
      this.value instanceof Signal ? this.value.value : this.value;
    this.ele.textContent = newValue as string;
  }

  build(): Widget | HTMLElement {
    this.ele = document.createElement("span");
    const initialValue =
      this.value instanceof Signal ? this.value.value : this.value;
    // this.element.textContent = initialValue;
    this.ele.textContent = initialValue as string;
    return this.ele;
  }
}

export function TextFn(value: string | Signal<String>): Widget {
  return new TextWidget(value);
}
export const text = (value: string | Signal<String>): Widget =>
  new TextWidget(value);
