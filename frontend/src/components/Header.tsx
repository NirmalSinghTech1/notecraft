import { NotebookPen, Plus } from "lucide-react";
import { Link } from "react-router";

export default function Header() {
  return (
    <header className="backdrop-blur-lg self-start w-full bg-gray-600/30 md:max-w-9/10 mx-auto md:rounded-lg py-4 px-6 shadow-lg border-b border-r border-gray-500/20">
      <div className="flex items-center justify-between w-full">

        <Link to='/' className="flex items-center gap-2">
          <NotebookPen />
          <h1 className="font-medium text-xl tracking-tight">
            Note<span className="text-theme-light">Craft</span>
          </h1>
        </Link>

        <Link
          to="/create"
          className="flex items-center text-center gap-1 py-2 px-4 bg-linear-[to_top,transparent,#A855F7_150%] border-l border-t border-gray-500/70 transition-all duration-200 shadow-xl hover:bg-[#A855F750] outline outline-transparent hover:outline hover:outline-gray-400 active:scale-95 active:translate-y-1 rounded-lg"
        >
          <Plus />
          New Note
        </Link>

      </div>
    </header>
  );
}
