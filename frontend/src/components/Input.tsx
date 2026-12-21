export default function Input({
  id,
  placeholder,
}: {
  id: string;
  placeholder: string;
}) {
  return (
    <input
      type="text"
      id={id}
      placeholder={placeholder}
      className="text-sm border border-theme-light/40 focus:outline-2 focus:outline-theme-light/50 backdrop-blur-xl py-2 px-3 rounded-xl outline-0 bg-gray-500/30"
      autoComplete="off"
      required
    />
  );
}
