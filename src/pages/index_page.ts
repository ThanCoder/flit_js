import { StatefulWidget } from "../core/interfaces/stateful_widget";
import type { Widget } from "../core/interfaces/widget";
import { FlitSystem } from "../core/listener/flit_system";
import { observer } from "../core/listener/observer";
import { FlitNavigator } from "../core/router";
import { button, column, h1, text } from "../core/widgets";

export class IndexPage extends StatefulWidget {
  private themeCleanup?: () => void;

  protected initState(): void {
    FlitSystem.startListenScreenResize();

    // this.themeCleanup = FlitSystem.isMobile.subscribe(() => {
    //   console.log(`indexPage:isMobile ${FlitSystem.isMobile.value}`);
    // });
  }
  render(): Widget {
    return column({
      children: [
        h1({ child: text("Home Page") }),
        button({
          label: "Go About Page",
          onPressed() {
            FlitNavigator.push("/about");
          },
        }),
        observer([FlitSystem.isMobile], () => {
          console.log(`observer: ${FlitSystem.isMobile.value}`);

          return text(`IsMoble: ${FlitSystem.isMobile.value}`);
        }),
      ],
    });
  }
  public onDispose(): void {
    if (this.themeCleanup) this.themeCleanup();
    console.log(`dispose: IndexPage`);
  }
}
