import { StatefulWidget } from "../core/interfaces/stateful_widget";
import type { Widget } from "../core/interfaces/widget";
import { column, h1, h2, h3, h4, text } from "../core/widgets";

export class IndexPage extends StatefulWidget {
  render(): Widget {
    return column({
      children: [
        h1({ child: text("h1") }),
        h2({ child: text("h2") }),
        h3({ child: text("h3") }),
        h4({ child: text("h4") }),
      ],
    });
  }
}
