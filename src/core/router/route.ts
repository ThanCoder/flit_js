import type { Widget } from "../interfaces/widget";

// types/route.ts
export type RouteHandler = (params?: any, child?: Widget) => Widget;

export interface RouteConfig {
  path: string;
  widget: RouteHandler;
  children?: RouteConfig[];
}
