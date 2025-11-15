export default function InputField({ label, ...props }) {
  return (
    <div className="flex flex-col w-full">
      <label className="text-sm text-gray-700 mb-1">{label}</label>
      <input
        {...props}
        className="border rounded-lg px-3 py-2 outline-none focus:border-[#5272FF]"
      />
    </div>
  );
}
