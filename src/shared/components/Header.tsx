import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import ToggleTheme from "./ToggleTheme";
export default function Header() {
  return (
    <div className="p-3 z-10 h-14 m-3 rounded-2xl flex items-center backdrop-blur-lg justify-self-center justify-between bg-white/50 dark:bg-black/30 w-[90%] fixed border border-gray-600">
      <Menu className="h-6 w-6 cursor-pointer text-gray-500 transition-all duration-200 hover:scale-110 hover:text-purple-400 active:text-purple-600 active:scale-100" />
      <Link to="/">
        <div className="group relative inline-flex items-baseline transition-transform duration-300 hover:-rotate-2 hover:scale-105 active:rotate-0 active:scale-95">
          <span className="brand text-4xl font-black tracking-[-0.12em] text-gray-900 dark:text-white">
            CV
          </span>
          <span className="-ml-0.5 rotate-[-8deg] rounded-lg border-2 border-purple-500 px-1.5 py-0.5 text-lg font-extrabold text-purple-600 transition-all duration-300 group-hover:border-fuchsia-500 group-hover:text-fuchsia-500 group-hover:shadow-[0_5px_18px_rgba(168,85,247,0.35)] dark:text-purple-400">
            IT
          </span>
        </div>
      </Link>
      <ToggleTheme />
    </div>
  );
}