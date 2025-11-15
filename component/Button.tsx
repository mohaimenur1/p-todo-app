export default function Button({ children, variant = "primary", ...props }) {
  const styles = {
    primary: "bg-[#5272FF] text-white hover:bg-[#3d5df0]",
    secondary: "bg-gray-300 text-gray-700 hover:bg-gray-400",
  };

  return (
    <button
      {...props}
      className={`px-6 py-2 rounded-lg font-semibold transition ${styles[variant]}`}
    >
      {children}
    </button>
  );
}
