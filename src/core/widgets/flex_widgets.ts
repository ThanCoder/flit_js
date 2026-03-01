import { FlexWidget, type FlexProps } from "../interfaces/flex_widget";
import type { Widget } from "../interfaces/widget";

export class Column extends FlexWidget {
  constructor(props: FlexProps) {
    super(props, "column");
  }
}

export class Row extends FlexWidget {
  constructor(props: FlexProps) {
    super(props, "row");
  }
}

export const column = (props: FlexProps): Widget => new Column(props);
export const row = (props: FlexProps): Widget => new Row(props);
