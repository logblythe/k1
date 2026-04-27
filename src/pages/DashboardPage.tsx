import { getRouteApi } from "@tanstack/react-router";

const routeApi = getRouteApi("/dashboard");

export const DashboardPage = () => {
  const params = routeApi.useSearch();

  console.log("DashboardPage params:", params);

  return <div>DashboardPage</div>;
};
