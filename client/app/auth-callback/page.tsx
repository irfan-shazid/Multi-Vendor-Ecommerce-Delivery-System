import { redirect } from "next/navigation";
import { getSession } from "@/app/actions/mart-actions";

export default async function AuthCallbackPage() {
  const session = await getSession();

  if (!session?.user) {
    redirect("/login");
  }

  const role = session.user.role as string;
  const dashboardMap: Record<string, string> = {
    VENDOR: "/dashboard/vendor",
    DELIVERY_PARTNER: "/dashboard/delivery",
    ADMIN: "/dashboard/admin",
    SUPER_ADMIN: "/dashboard/super-admin",
  };

  redirect(dashboardMap[role] || "/");
}
