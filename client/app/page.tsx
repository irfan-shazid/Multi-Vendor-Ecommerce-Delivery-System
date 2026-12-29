import { redirect } from "next/navigation";
import { getSession } from "@/app/actions/mart-actions";
import HomeClient from "./HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const params = await searchParams;
  const session = await getSession();
  const role = session?.user?.role as string | undefined;

  if (role && role !== "CUSTOMER" && params?.view !== "home") {
    const dashboardMap: Record<string, string> = {
      VENDOR: "/dashboard/vendor",
      DELIVERY_PARTNER: "/dashboard/delivery",
      ADMIN: "/dashboard/admin",
      SUPER_ADMIN: "/dashboard/super-admin",
    };
    redirect(dashboardMap[role] || "/dashboard");
  }

  return <HomeClient />;
}
