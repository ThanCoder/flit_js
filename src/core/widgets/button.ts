import { StyleEngine, type FlitStyle } from "../interfaces/flit_style_engine";
import { Widget } from "../interfaces/widget";

export interface ButtonProps {
  label: string | Widget; // စာသား သို့မဟုတ် Widget (ဥပမာ- Icon ပါတဲ့ button)
  onPressed: () => void;
  // Partial ကိုသုံးမှ developer က စိတ်ကြိုက် property အနည်းငယ်ပဲ ထည့်လို့ရမှာပါ
  style?: FlitStyle;
}

export class Button extends Widget {
  constructor(private props: ButtonProps) {
    super();
  }

  build(): HTMLElement {
    const btn = document.createElement("button");

    // Label handling
    if (typeof this.props.label === "string") {
      btn.innerText = this.props.label;
    } else {
      btn.appendChild(this.props.label.assemble());
    }

    // 2. Default Styles (FlitJS Look)
    btn.style.padding = "8px 16px";
    btn.style.cursor = "pointer";
    btn.style.border = "1px solid #ccc";
    btn.style.borderRadius = "4px";
    btn.style.backgroundColor = "#efefef";
    btn.style.display = "inline-flex";
    btn.style.alignItems = "center";
    btn.style.justifyContent = "center";

    // 3. Advanced Styling (Direct Property Mapping)
    if (this.props.style) {
      // Style logic ကို engine ဆီ ပို့လိုက်တယ်
      const className = StyleEngine.generateClass(this.props.style);
      btn.classList.add(className);
    }

    // Event Listener
    btn.onclick = (e) => {
      e.preventDefault();
      this.props.onPressed();
    };

    return btn;
  }
}
export function ButtonFn(props: ButtonProps): Widget {
  return new Button(props);
}
export const button = (props: ButtonProps): Widget => new Button(props);
