import NoNotesUI from "../components/NoNotesUI";
import Note from "../components/Note";

export default function HomePage() {
  return (
    <div className="w-full h-full mx-auto">
      <div className="grid place-content-center justify-center place-items-center grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-0 gap-y-8">
        {/* <Note /> */}
      </div>
      <NoNotesUI />
    </div>
  );
}
