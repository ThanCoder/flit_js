import { signal } from "./signal";

// core/system.ts
export class FlitSystem {
  // ၁။ Theme Signal
  static theme = signal<"light" | "dark">(
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light",
  );

  // ၂။ Responsive Signal
  static isMobile = signal(window.innerWidth < 768);

  static startListenOSTheme() {
    // OS Theme ပြောင်းလဲမှုကို Listen လုပ်မယ်
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (e) => {
        this.theme.value = e.matches ? "dark" : "light";
      });
  }

  static startListenScreenResize() {
    // Screen Size ပြောင်းလဲမှုကို Listen လုပ်မယ်
    window.addEventListener("resize", () => {
      this.isMobile.value = window.innerWidth < 768;
      // console.log(window.innerWidth);
    });
  }

  static toggleTheme() {
    this.theme.value = this.theme.value === "light" ? "dark" : "light";
  }
}
