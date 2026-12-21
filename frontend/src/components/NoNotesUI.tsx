import { NotebookText } from "lucide-react";
import { Link } from "react-router";

export default function NoNotesUI() {
  return (
    <div className="flex flex-col gap-5 text-center items-center justify-center max-w-3/4 backdrop-blur-lg mx-auto">
      <span className="backdrop-blur-lg bg-theme-light/10 p-5 rounded-full">
        <NotebookText size={40} className="text-theme-primary/80" />
      </span>
      <h2 className="font-medium">
        It looks like you haven't created a note yet
      </h2>
      <p className="text-secondary text-sm max-w-md">
        Ready to organize your thoughts? Create your first note to get started
        on your journey.
      </p>
      <Link
        to="create"
        className="backdrop-blur-lg mt-6 bg-theme-primary/40 shadow-md cursor-pointer hover:bg-theme-primary/60 hover:transition-all hover:duration-300 hover:scale-102 rounded-3xl px-6 py-3"
      >
        Create Your First Note
      </Link>
    </div>
  );
}
