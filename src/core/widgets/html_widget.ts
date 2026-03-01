import { StyleEngine, type FlitStyle } from "../interfaces/flit_style_engine";
import { Widget } from "../interfaces/widget";

export interface HTMLWidgetProps {
  style?: FlitStyle;
  attributes?: Record<string, string>;
  id?: string;
  className?: string;
}

export abstract class HTMLWidget extends Widget {
  constructor(
    protected htmlProps: HTMLWidgetProps,
    protected tagName: string,
  ) {
    super();
  }

  // Element တစ်ခုကို ဖန်တီးပြီး Style နဲ့ Event တွေ တပ်ဆင်ပေးမယ့် အကူအညီပေးသူ
  protected createHTMLElement(): HTMLElement {
    const el = document.createElement(this.tagName);

    // ၁။ Style Handling (StyleEngine သုံးပြီး Class ထုတ်မယ်)
    if (this.htmlProps.style) {
      const className = StyleEngine.generateClass(this.htmlProps.style);
      el.classList.add(className);
    }

    // ၂။ ID နဲ့ အခြား Class တွေရှိရင် ထည့်မယ်
    if (this.htmlProps.id) el.id = this.htmlProps.id;
    if (this.htmlProps.className) el.classList.add(this.htmlProps.className);

    // ၃။ Custom Attributes (ဥပမာ- href, type, placeholder)
    if (this.htmlProps.attributes) {
      for (const [key, value] of Object.entries(this.htmlProps.attributes)) {
        el.setAttribute(key, value);
      }
    }

    return el;
  }
}

export abstract class SelfClosingHTMLWidget extends HTMLWidget {
  constructor(props: HTMLWidgetProps, tagName: string) {
    super(props, tagName);
  }

  // Self-closing ဖြစ်တဲ့အတွက် build မှာ အထဲကို ဘာမှ ထပ်ထည့်စရာမလိုဘူး
  build(): HTMLElement {
    return this.createHTMLElement();
  }
}
