

import React, { useState, useRef } from "react";

export default function Gallery() {
  const [images, setImages] = useState(["/img1.jpg", "/img2.jpg", "/img3.jpg"]);
  const fileRef = useRef(null);


  const handleAdd = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImages((prev) => [...prev, url]);
  };





  return (
    <div className="p-5">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-gray-200 text-sm font-semibold">Gallery</h3>
        <div className="flex gap-2 items-center">
          <button
            onClick={() => fileRef.current.click()}
            className="text-xs px-3 py-2 rounded-full bg-[#3B3F43] text-gray-200 hover:bg-[#2f3336]"
          >
            + ADD IMAGE
          </button>
          <div className="flex gap-1">
            <button className="w-7 h-7 bg-[#3B3F43] rounded-full">◀</button>
            <button className="w-7 h-7 bg-[#3B3F43] rounded-full">▶</button>
          </div>
        </div>
      </div>



      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={handleAdd}
        className="hidden"
      />

      <div className="grid grid-cols-3 gap-3">
        {images.map((img, i) => (
          <div
            key={i}
            className="rounded-md overflow-hidden border border-[#3b3f41] w-[206px] h-[130px] bg-[#1c1e21]"
          >
            <img src={img} alt={`img-${i}`} className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
