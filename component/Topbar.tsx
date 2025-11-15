import { Bell, Calendar } from "lucide-react";

export default function Topbar() {
  return (
    <div className="flex justify-between items-center bg-white shadow-sm px-8 py-4">
      <h1 className="font-bold text-xl">DREAMY SOFTWARE</h1>

      <div className="flex items-center gap-6">
        <Bell className="text-[#5272FF]" />
        <div className="flex items-center gap-2">
          <Calendar className="text-[#5272FF]" />
          <div className="text-sm">
            Friday <br /> 07/11/2025
          </div>
        </div>
      </div>
    </div>
  );
}
