import { useAuthStore } from "@/store";

export const DashboardPage = () => {
  const { user } = useAuthStore();

  return <div>{JSON.stringify(user)}</div>;
};
