import React, { useState } from "react";

import img1 from "../images/poert1.png";
import img2 from "../images/port2.png";
import img3 from "../images/port3.png";

const images = [
  { id: 1, src: img1 },
  { id: 2, src: img2 },
  { id: 3, src: img3 },
  { id: 4, src: img1 },
  { id: 5, src: img2 },
  { id: 6, src: img3 },
];

export default function Portfolio() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <section className="py-[90px]">
        <div className="w-4/5 max-w-[900px] mx-auto text-center">

          <h2 className="text-4xl font-bold text-[#2c3e50] mb-4">
            PORTFOLIO COMPONENT
          </h2>

          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-20 h-1 rounded bg-[#2c3e50]"></span>
            <span className="text-lg text-[#2c3e50]">★</span>
            <span className="w-20 h-1 rounded bg-[#2c3e50]"></span>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-12 place-items-center">
            {images.map((item) => (
              <div key={item.id} className=" relative overflow-hidden rounded-lg cursor-pointer"
                onClick={() => setSelected(item.src)}
              >
                <img
                  src={item.src}
                  className=" w-[300px] object-cover"
                  alt="portfolio"
                />
                <div className="absolute inset-0 bg-[#1abc9c]/80 opacity-0 hover:opacity-100 flex items-center justify-center transition">
                  <span className="text-white text-[100px]">＋</span>
                </div>
              </div>
            ))}
          </div>



        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-[999]"
          onClick={() => setSelected(null)}
        >
          <img
            src={selected}
            className="w-[550px] max-w-[80vw]"
            alt="selected"
          />
        </div>
      )}
    </>
  );
}
