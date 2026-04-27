import { createRootRoute, createRoute } from "@tanstack/react-router";
import { DashboardPage } from "./pages/DashboardPage";
import { LoginPage } from "./pages/LoginPage";

const rootRoute = createRootRoute();

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LoginPage,
});

const dashboardRoute = createRoute({
  params: {},
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: DashboardPage,
  //   beforeLoad: ({ context }) => {
  // if (!context.authentication.isAuthenticated()) {
  //   throw redirect({
  //     to: "/login",
  //   });
  // }
  //   },
});

export const routeTree = rootRoute.addChildren([loginRoute, dashboardRoute]);
