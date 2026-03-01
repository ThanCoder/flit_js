import { FlitNavigator } from "../core/router";
import type { Widget } from "../core/interfaces/widget";
import { button, column, h1, text } from "../core/widgets";
import { StatefulWidget } from "../core/interfaces/stateful_widget";

export class AboutPage extends StatefulWidget {
  render(): Widget {
    return column({
      children: [
        h1({ child: text("About Page") }),
        button({
          label: "Go index page",
          onPressed() {
            FlitNavigator.push("/");
          },
        }),
      ],
    });
  }
  public dispose(): void {
    console.log(`dispose: AboutPage`);
  }
}
