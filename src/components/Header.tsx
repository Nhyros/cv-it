import { Link } from "react-router-dom";
import { Menu } from "lucide-react";
import ToggleTheme from "./ToggleTheme";
export default function Header() {
  return (
    <div className="p-3 z-10 h-14 m-3 rounded-2xl flex items-center backdrop-blur-lg justify-self-center justify-between bg-white/50 dark:bg-black/30 w-[90%] fixed border border-gray-600">
      <Menu className="h-6 w-6 cursor-pointer text-gray-500 transition-all duration-200 hover:scale-110 hover:text-purple-400 active:text-purple-600 active:scale-100" />
      <Link to="/">
        <div className="transition-all duration-200 hover:scale-110">
          <p className="italic text-4xl font-bold text-purple-600
            hover:cursor-pointer active:text-purple-600 hover:text-purple-600/50 ">
            CV<span className="text-2xl not-italic">it</span>
          </p>
        </div>
      </Link>
      <ToggleTheme />
    </div>
  );
}