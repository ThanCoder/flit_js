import { Widget } from "./widget";
import { HTMLWidget, type HTMLWidgetProps } from "../widgets/html_widget";

export interface FlexProps extends HTMLWidgetProps {
  children: Widget[];
  gap?: string;
  justify?: "start" | "center" | "end" | "space-between" | "space-around";
  align?: "start" | "center" | "end" | "stretch";
}

export abstract class FlexWidget extends HTMLWidget {
  constructor(
    protected props: FlexProps,
    private direction: "row" | "column",
  ) {
    super(props, direction);
  }

  build(): HTMLElement {
    const el = document.createElement("div");
    el.style.display = "flex";
    el.style.flexDirection = this.direction;

    // Auto-completion ရမယ့် style logic
    if (this.props.gap) el.style.gap = this.props.gap;
    if (this.props.justify)
      el.style.justifyContent = this.props.justify
        .replace("start", "flex-start")
        .replace("end", "flex-end");
    if (this.props.align)
      el.style.alignItems = this.props.align
        .replace("start", "flex-start")
        .replace("end", "flex-end");

    // Children တွေကို assemble လုပ်ပြီး ထည့်မယ်
    this.props.children.forEach((child) => {
      el.appendChild(child.assemble());
    });

    return el;
  }
}
