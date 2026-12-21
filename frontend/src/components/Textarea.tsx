export default function Textarea({ ...props }) {
  return (
    <textarea
      id="title"
      placeholder="Start writing your note..."
      rows={7}
      className="text-sm border border-theme-light/40 focus:outline-2 focus:outline-theme-light/50 backdrop-blur-xl py-2 px-3 rounded-xl outline-0 bg-gray-500/30 resize-none"
      autoComplete="off"
      required
      {...props}
    />
  );
}
