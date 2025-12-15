import React from "react";
import avatar from "../assets/avatar.svg";

export default function Home() {
  return <>
    <section className="bg-[#1abc9c] text-white py-[90px]">
      <div className="w-4/5 max-w-[900px] mx-auto text-center">

        <div className="w-[260px] h-[260px] mx-auto mb-6">
          <img src={avatar} alt="avatar" className="w-full h-auto block" />
        </div>

        <h2 className="text-4xl font-bold mb-4 flex justify-center items-center">
          START FRAMEWORK
        </h2>

        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="w-20 h-1 rounded bg-white"></span>
          <span className="text-lg text-white">★</span>
          <span className="w-20 h-1 rounded bg-white"></span>
        </div>

        <p className="text-base">
          Graphic Artist - Web Designer - Illustrator
        </p>

      </div>
    </section>

  </>
}
