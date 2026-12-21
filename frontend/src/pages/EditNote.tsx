import { SquarePen, Check, ArrowLeft, Trash } from "lucide-react";
import { Link } from "react-router";
import Label from "../components/Label";
import Input from "../components/Input";
import Textarea from "../components/Textarea";

export default function EditNote() {
  return (
    <div className="h-full w-full max-w-175">
      <Link
        to="/"
        className="flex items-center gap-2 text-secondary hover:text-primary"
      >
        <ArrowLeft />
        Back to all notes
      </Link>
      <div className="flex items-center gap-3 my-7">
        <SquarePen size={40} className="text-theme-light" />
        <div>
          <h1 className="font-semibold text-xl">Edit Note</h1>
          <p className="text-secondary text-[13px]">
            Update your note details below.
          </p>
        </div>
      </div>

      <div className="border border-theme-light/40 rounded-2xl p-6 backdrop-blur-xl bg-linear-330 from-gray-700/20 from-30% to-theme-dark/20">
        <form action="" className="flex flex-col gap-5">
          <div className="flex flex-col gap-1">
            <Label htmlFor="title" name="Title" />
            <Input id="title" placeholder="Enter a note title..." />
          </div>

          <div className="flex flex-col gap-1">
            <Label htmlFor="content" name="Content" />
            <Textarea />
            <p className="text-[13px] text-secondary/70">
              All fields are required.
            </p>
          </div>
          <div className="flex items-center justify-between gap-5 mt-10">
            <Link
              to="/"
              type="button"
              className="flex items-center gap-1 cursor-pointer shadow-lg backdrop-blur-xl bg-red-400/10 hover:bg-red-400/30 py-2 px-5 rounded-xl border-2 border-rose-400/50 text-rose-400 hover:transition-colors hover:duration-200"
            >
              <Trash size={20} />
              Delete Note
            </Link>
            <div className="flex items-center gap-4">
              <Link
                to="/"
                type="button"
                className="cursor-pointer shadow-lg backdrop-blur-xl bg-gray-500/30 py-2 px-5 rounded-xl border-b border-r border-theme-light/40 hover:transition-colors hover:duration-200 hover:bg-gray-500/50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="cursor-pointer shadow-lg flex items-center gap-1 backdrop-blur-xl bg-theme-light/40 py-2 pr-5 pl-3 rounded-xl border-b border-r border-gray-500 hover:transition-colors hover:duration-200 hover:bg-theme-light/60"
              >
                <Check />
                Save Note
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
