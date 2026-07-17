import { Outlet } from "react-router-dom";
import { SiteHeader } from "@/components/layout/site-header";
import { AdminSidebar } from "@/components/layout/admin-sidebar";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader variant="admin" />
      <div className="flex flex-1">
        <AdminSidebar />
        <main className="flex-1 overflow-auto px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
