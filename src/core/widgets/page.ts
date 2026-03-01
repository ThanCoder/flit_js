import { Widget } from "../interfaces/widget";

export abstract class PageWidget extends Widget {
  abstract render(): Widget;

  build(): Widget | HTMLElement {
    return this.render();
  }
}
