import { SelfClosingHTMLWidget, type HTMLWidgetProps } from "./html_widget";

// core/controller.ts
export class TextController {
  private _el?: HTMLInputElement;
  private _value: string = "";

  // Widget က render ဖြစ်ပြီးရင် သူ့ရဲ့ element ကို လာချိတ်ပေးရမယ်
  bind(el: HTMLInputElement) {
    this._el = el;
    this._el.value = this._value;
  }

  get text() {
    return this._el ? this._el.value : this._value;
  }

  set text(val: string) {
    this._value = val;
    if (this._el) this._el.value = val;
  }
}

export interface TextFieldProps extends HTMLWidgetProps {
  controller?: TextController; // Controller ထည့်ပေးလိုက်မယ်
  placeholder?: string;
  type?: "text" | "password" | "number" | "email";
  value?: string;
  // Event callbacks
  onChanged?: (value: string) => void; // စာရိုက်တိုင်း ခေါ်မယ်
  onSubmitted?: (value: string) => void; // Enter နှိပ်ရင် ခေါ်မယ်
}

export class TextField extends SelfClosingHTMLWidget {
  constructor(private props: TextFieldProps) {
    const { placeholder, type, value, ...rest } = props;
    super(
      {
        ...rest,
        attributes: {
          placeholder: placeholder || "",
          type: type || "text",
          value: value || "", // default value ရှိရင် ထည့်မယ်
        },
      },
      "input",
    );
  }

  build(): HTMLElement {
    const el = this.createHTMLElement() as HTMLInputElement;

    // Controller ရှိရင် Bind လုပ်ပေးမယ်
    if (this.props.controller) {
      this.props.controller.bind(el);
    }

    // ၁။ စာရိုက်တိုင်း value ကို ပို့ပေးမယ့် logic
    if (this.props.onChanged) {
      el.oninput = () => {
        this.props.onChanged!(el.value);
      };
    }

    // ၂။ Enter ခေါက်ရင် ခေါ်မယ့် logic
    if (this.props.onSubmitted) {
      el.onkeydown = (e) => {
        if (e.key === "Enter") {
          this.props.onSubmitted!(el.value);
        }
      };
    }

    return el;
  }
}
