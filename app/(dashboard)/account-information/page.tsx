import Button from "@/component/Button";
import InputField from "@/component/InputField";
import { Camera } from "lucide-react";

export default function AccountInformation() {
  return (
    <div className="bg-white p-10 rounded-2xl shadow-sm">
      <h2 className="text-2xl font-semibold mb-6 border-b pb-2">
        Account Information
      </h2>

      {/* Upload Section */}
      <div className="flex items-center gap-6 border border-[#9F9F9F] p-6 rounded-xl  mb-10">
        <div className="relative">
          <div className="w-28 h-28 bg-gray-300 rounded-full"></div>

          <div className="absolute bottom-0 right-0 bg-[#5272FF] p-2 rounded-full text-white">
            <Camera size={18} />
          </div>
        </div>

        <button className="bg-[#5272FF] text-white px-5 py-2 rounded-lg hover:bg-[#3d5df0]">
          Upload New Photo
        </button>
      </div>

      {/* Form Section */}
      <div className="border border-[#9F9F9F] rounded-xl p-8 space-y-6">
        <div className="flex gap-4">
          <InputField label="First Name" placeholder="Enter first name" />
          <InputField label="Last Name" placeholder="Enter last name" />
        </div>

        <InputField label="Email" placeholder="Enter email" />

        <div className="flex gap-4">
          <InputField label="Address" placeholder="Enter address" />
          <InputField label="Contact Number" placeholder="Enter number" />
        </div>

        <InputField label="Birthday" placeholder="DD/MM/YYYY" />
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-4 mt-8">
        <Button className="flex-1 w-32">Save Changes</Button>
        <Button className="flex-1 w-32">Cancel</Button>
      </div>
    </div>
  );
}
