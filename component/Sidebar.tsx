"use client";

import { Home, CheckSquare, User, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  href: string;
}

export default function Sidebar() {
  return (
    <div className="w-64 bg-[#0c1b45] text-white flex flex-col items-center py-8">
      <img
        src="/avatar.jpg"
        alt="User"
        className="w-24 h-24 rounded-full mb-3 object-cover"
      />

      <p className="font-semibold text-lg">amanuel</p>
      <p className="text-sm text-gray-300 mb-8">amanuel@gmail.com</p>

      <nav className="w-full px-4 space-y-3">
        <SidebarItem href="#" icon={<Home size={18} />} label="Dashboard" />
        <SidebarItem
          href="/todos"
          icon={<CheckSquare size={18} />}
          label="Todos"
        />
        <SidebarItem
          href="/account-information"
          active
          icon={<User size={18} />}
          label="Account Information"
        />
      </nav>

      <div className="mt-auto px-4 w-full">
        <SidebarItem
          href="/logout"
          icon={<LogOut size={18} />}
          label="Logout"
        />
      </div>
    </div>
  );
}

function SidebarItem({ icon, label, href }: SidebarItemProps) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link href={href}>
      <div
        className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer
      ${active ? "bg-white/10" : "hover:bg-white/10"}`}
      >
        {icon}
        <span>{label}</span>
      </div>
    </Link>
  );
}
