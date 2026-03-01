import { FlitNavigator, type RouteConfig } from "./core/router";

import { IndexPage } from "./pages/index_page";
import { AboutPage } from "./pages/about_page";

import './style.css'

// Flit.runApp("app", app);
const routes: RouteConfig[] = [
  {
    path: "/",
    widget: (_) => new IndexPage(),
  },
  {
    path: "/about",
    widget: (_) => new AboutPage(),
  },
];
FlitNavigator.setup("app", routes);
