import React from "react";

export default function About() {
  return <>
    <section className="bg-[#1abc9c] text-white py-[180px]">
      <div className="w-4/5 max-w-[900px] mx-auto text-center">

        <h2 className="text-4xl font-bold mb-4">ABOUT COMPONENT</h2>

        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="w-20 h-1 rounded bg-white"></span>
          <span className="text-lg text-white">★</span>
          <span className="w-20 h-1 rounded bg-white"></span>
        </div>

        <div className="flex justify-center gap-10 max-w-[900px] mx-auto text-left text-base leading-relaxed">
          <p>
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
          </p>
          <p>
            Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
          </p>
        </div>

      </div>
    </section>


  </>

}
