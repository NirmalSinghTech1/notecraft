import { Calendar, PencilLine, Trash, FileText } from "lucide-react";
import { Link } from "react-router";

export default function Note() {
  return (
    <Link to='/edit' className="w-75 h-50 pt-6 pb-4 px-5 rounded-2xl border border-gray-600/40 bg-linear-to-t from-gray-700/30 to-gray-500/20 backdrop-blur-xl cursor-pointer outline-purple-400/80 hover:transition-colors hover:duration-200 hover:outline-2 hover:outline-purple-400/80 hover:backdrop-blur-xl hover:bg-linear-to-t hover:from-transparent hover:to-purple-600/10 hover:shadow-2xl">
      <div className="flex flex-col gap-2 h-full">
        <div className="flex gap-2">
          <FileText size={26} className="text-gray-300" />
          <h3 className="font-semibold text-xl line">Project Roadmap</h3>
        </div>
        <p className="text-[13px] text-secondary line-clamp-3">
          High-level plan for Q1: finalize features, align with design, and
          prepare for the beta release...
        </p>
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2">
            <Calendar size={15} color="#C4C3D2" />
            <p className="text-secondary text-[12px]">Jan 26, 2025 6:42 PM</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="border border-gray-500/70 bg-gray-500/20 p-2 rounded-lg hover:transition-colors hover:duration-200 hover:bg-gray-500/40">
              <PencilLine size={17} />
            </span>
            <span className="border border-red-400/50 bg-red-400/10 p-2 rounded-lg hover:transition-colors hover:duration-200 hover:bg-red-400/30">
              <Trash size={17} color="oklch(71.2% 0.194 13.428)" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
