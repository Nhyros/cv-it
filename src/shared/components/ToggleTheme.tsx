import { useEffect } from "react";
import { Sun, Moon} from "lucide-react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function ToggleTheme(){

  const [darkTheme , setDarkTheme] = useLocalStorage('isTheme',true)

  useEffect(()=>{
    document.documentElement.classList.toggle('dark',darkTheme)
  },[darkTheme])

  return (
    <div onClick={()=>setDarkTheme(!darkTheme)} 
    className="transition-all duration-200 hover:scale-110 w-12 h-7 rounded-4xl border flex p-0.5 dark:bg-purple-600 bg-white">
      <span 
      className="w-6 rounded-4xl bg-gray-400 dark:ml-5 flex justify-center items-center dark:motion-preset-fade">
        {darkTheme ? <Sun  size={12} /> : <Moon  size={12} />}
      </span>
    </div>
  )
}
