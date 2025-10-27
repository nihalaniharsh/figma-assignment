  
import React, { useEffect, useState } from "react";
import RightPanel from "./components/RightPanel";

export default function App() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const baseWidth = 1728;
      const baseHeight = 895;

      const scaleX = window.innerWidth / baseWidth;
      const scaleY = window.innerHeight / baseHeight;

      
      setScale(Math.min(scaleX, scaleY));
    };




    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);


  return (
    <div className="fixed inset-0 bg-[#1E2224] overflow-hidden flex items-center justify-center">
      <div
        className="relative rounded-[28px] shadow-2xl transition-transform duration-300"
        style={{
          width: "1728px",
          height: "895px",
          background: "linear-gradient(180deg, #373E44 0%, #191B1F 100%)",
          transform: `translate(-50%, -50%) scale(${scale})`,
          position: "absolute",
          top: "50%",
          left: "50%",
          transformOrigin: "center center",
        }}
      >
     
        <div className="absolute top-[96px] left-[922px] w-[720px]">
          <RightPanel />
        </div>
      </div>
    </div>
  );
}
