import {Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Body from "./components/Body";
import CvSchema from "./components/schema/cvSchema";

export default function App() {
  return (
    <div className="dark:text-[white] dark:bg-black/90">
      <Header />
      <Routes>
        <Route path="/" element={<Body />} />
        <Route path="/cvSchema" element={<CvSchema />} />
      </Routes>
    </div>
  );
}