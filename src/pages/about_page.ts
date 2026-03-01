import { FlitNavigator } from "../core/router";
import type { Widget } from "../core/interfaces/widget";
import { ButtonFn, column, PageWidget, TextFn } from "../core/widgets";

export class AboutPage extends PageWidget {
  render(): Widget {
    return column({
      children: [
        TextFn("about page"),
        ButtonFn({
          label: "go index page",
          onPressed() {
            FlitNavigator.push("/");
          },
        }),
      ],
    });
  }
}
