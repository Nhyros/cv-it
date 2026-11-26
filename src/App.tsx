import {Route, Routes } from "react-router-dom";
import Header from "./shared/components/Header";
import Body from "./features/landing/Body";
import CVForm from "./features/cv-builder/CVForm";

export default function App() {
  return (
    <div className="dark:text-[white] dark:bg-black/90">
      <Header />
      <Routes>
        <Route path="/" element={<Body />} />
        <Route path="/cvSchema" element={<CVForm />} />
      </Routes>
    </div>
  );
}