import type { Widget } from "../interfaces/widget";
import { HTMLWidget, type HTMLWidgetProps } from "./html_widget";

export interface ContainerProps extends HTMLWidgetProps {
  child: Widget;
}

export class Container extends HTMLWidget {
  constructor(private props: ContainerProps) {
    super(props, "div");
  }

  build(): HTMLElement {
    const div = this.createHTMLElement();
    if (this.props.child) {
      div.appendChild(this.props.child.assemble());
    }
    return div;
  }
}
