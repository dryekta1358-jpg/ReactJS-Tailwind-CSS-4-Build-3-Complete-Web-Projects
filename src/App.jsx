import React from "react";
import Controls from "./components/Controls";
import { useState } from "react";

const App = () => {
  const [frameZoom, setFrameZoom] = useState(false);

  const toggleZoom = () => {
    setFrameZoom(!frameZoom);
  };

  return (
    <div className="w-full h-screen grid place-items-center">
      <div
        className={`${
          frameZoom ? "w-[90vw] h-[90vh]" : "w-[70vw] h-[85vh]"
        } min-w-[70vw] min-h-[85vh] max-w-[90vw] max-h-[90vh] border border-gray-300 rounded-2xl resize overflow-auto relative transition-all duration-300 ease-in-out`}
      >
        <Controls toggleZoom={toggleZoom} frameZoom={frameZoom} />
      </div>
    </div>
  );
};

export default App;
