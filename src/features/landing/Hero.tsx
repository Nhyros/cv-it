import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
function Preview() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.9]);

  return (
    <motion.img
      className="drop-shadow-2xl drop-shadow-purple-600/50 "
      src="/images/CV-Template.jpeg"
      alt="CV template"
      style={{ scale }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      
    />
  );
}
export default function Hero(){

  return(
    <div className="flex-col flex justify-center items-center">
      <div className="min-h-150 w-full flex flex-col items-center justify-center gap-8 text-center" >
        <motion.h2
          className="text-4xl font-bold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Start your job journey with a{" "}
          <span className="inline-block text-5xl font-extrabold text-purple-600 dark:text-purple-400 transition-all duration-300 hover:drop-shadow-[0_8px_16px_rgba(147,51,234,0.35)]">
            good CV
          </span>
        </motion.h2>

        <motion.p
          className="text-gray-500"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Our CV builder helps your CV stand out to{" "}
        <span className="font-extrabold text-green-600 drop-shadow-green-600 drop-shadow-xl">90%</span>        
        </motion.p>

        <Link to="/cvSchema">
          <motion.button
            className="button text-2xl !shadow-lg !w-[280px] h-13"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            Start Now
          </motion.button>
        </Link>
      </div>
      <div className=" flex w-[70%]">
      <Preview />
      </div>
    </div>
  )
}