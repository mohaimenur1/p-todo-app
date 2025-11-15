"use client";
import Sidebar from "@/component/Sidebar";
import Topbar from "@/component/Topbar";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex flex-col flex-1">
        <Topbar />
        <div className="p-8 bg-[#EEF7FF]">{children}</div>
      </div>
    </div>
  );
}
