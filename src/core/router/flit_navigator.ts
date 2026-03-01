import { Flit } from "../interfaces/flit_engine";
import type { Widget } from "../interfaces/widget";
import type { RouteConfig } from "./route";

export class FlitNavigator {
  private static routes: RouteConfig[] = [];
  private static rootId: string;

  // ၁။ Router ကို စတင်သတ်မှတ်ခြင်း
  static setup(rootId: string, routes: RouteConfig[]) {
    this.rootId = rootId;
    this.routes = routes;

    // Browser back/forward နှိပ်ရင် UI လိုက်ပြောင်းဖို့
    window.onpopstate = () => this.handleRoute(window.location.pathname);

    // လက်ရှိ URL အတိုင်း စဖွင့်ပေးဖို့
    this.handleRoute(window.location.pathname);
  }

  // ၂။ URL အသစ်သို့ သွားခြင်း
  static push(path: string, params?: any) {
    window.history.pushState(params, "", path);
    this.handleRoute(path, params);
  }

  // ၃။ Path ကို ရှာဖွေပြီး Widget Tree တည်ဆောက်ခြင်း
  private static handleRoute(path: string, params?: any) {
    const matchedWidget = this.matchRoute(path, this.routes, params);
    if (matchedWidget) {
      // ၃။ UI ကို Render လုပ်မယ်
      Flit.runApp(this.rootId, matchedWidget);
    } else {
      console.error("404: Page not found");
    }
  }

  // Nested Matching Logic (Recursive)
  private static matchRoute(
    path: string,
    routes: RouteConfig[],
    params?: any,
  ): Widget | null {
    // ၁။ အရင်ဆုံး Exact Match ကို အရင်ရှာမယ်
    for (const route of routes) {
      if (route.path === path) {
        return route.widget(params || window.history.state);
      }
    }

    // ၂။ မတွေ့ရင်မှ Nested/Partial Match အတွက် စစ်မယ်
    for (const route of routes) {
      // Root (/) မဟုတ်ဘဲနဲ့ ရှေ့က တူနေတဲ့ path ကို ရှာတာ
      if (route.path !== "/" && path.startsWith(route.path)) {
        const remainingPath = path.replace(route.path, "");

        let childWidget: Widget | undefined;
        if (route.children && remainingPath !== "") {
          childWidget =
            this.matchRoute(remainingPath, route.children, params) || undefined;
        }
        return route.widget(params || window.history.state, childWidget);
      }
    }

    // ၃။ ဘာမှ မတွေ့ရင် Root ကို ပြန်ရှာမယ် (သို့မဟုတ် 404)
    const rootRoute = routes.find((r) => r.path === "/");
    return rootRoute ? rootRoute.widget(params) : null;
  }
}
