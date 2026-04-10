import { AuthGuard } from "@/components/AuthGuard";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <div className="bg-background min-h-screen py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          <DashboardSidebar />
          <div className="flex-1">
            {children}
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
