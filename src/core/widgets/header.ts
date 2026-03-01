import type { Widget } from "../interfaces/widget";
import { HTMLWidget, type HTMLWidgetProps } from "./html_widget";

export interface HeaderProps extends HTMLWidgetProps {
  child: Widget;
}

export class Header extends HTMLWidget {
  constructor(
    tagName: string,
    private props: HeaderProps,
  ) {
    super(props, tagName);
  }
  build(): Widget | HTMLElement {
    const ele = this.createHTMLElement();
    ele.appendChild(this.props.child.assemble());
    return ele;
  }
}

export const h1 = (props: HeaderProps): Widget => new Header("h1", props);
export const h2 = (props: HeaderProps): Widget => new Header("h2", props);
export const h3 = (props: HeaderProps): Widget => new Header("h3", props);
export const h4 = (props: HeaderProps): Widget => new Header("h4", props);
