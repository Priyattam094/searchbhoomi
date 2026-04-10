import { AdminGuard } from "@/components/AuthGuard";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminGuard>
      <div className="bg-slate-50 min-h-screen py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          <AdminSidebar />
          <div className="flex-1">
            {children}
          </div>
        </div>
      </div>
    </AdminGuard>
  );
}
