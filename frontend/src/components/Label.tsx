export default function Label({
  htmlFor,
  name,
}: {
  htmlFor: string;
  name: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="font-semibold after:ml-0.5 after:text-red-500 after:content-['*']"
    >
      {name}
    </label>
  );
}
