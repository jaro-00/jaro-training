import Topbar from "../topbar";
import Sidebar from "../sidebar";

export default function DashboardLayout({
    children,
  }: {
    children: React.ReactNode;
  }) {
    return (
      <div className="flex">
        <Sidebar />
  
        <div className="flex-1 ml-24">
          <Topbar />
          <main className="mt-16 p-4">{children}</main>
        </div>
      </div>
    );
  }