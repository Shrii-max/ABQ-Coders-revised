import { Outlet } from "react-router-dom";
import { SiteHeader } from "@/components/layout/site-header";
import { AppSidebar } from "@/components/layout/app-sidebar";

export default function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader variant="app" />
      <div className="flex flex-1">
        <AppSidebar />
        <main className="flex-1 overflow-auto px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
