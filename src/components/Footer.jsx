import React from "react";

export default function Footer() {
  return <>
    <section className="bg-[#2c3e50] text-white py-16 flex flex-col md:flex-row justify-center gap-[210px] text-center">
      <div className="max-w-[200px]">
        <h3 className="mb-5 text-xl font-bold">LOCATION</h3>
        <p>2215 John Daniel Drive</p>
        <p>Clark, MO 65243</p>
      </div>

      <div className="max-w-[200px]">
        <h3 className="mb-5 text-xl font-bold">AROUND THE WEB</h3>
        <div className="flex justify-center items-center gap-4">
          <a className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-lg text-white hover:bg-white hover:text-[#2c3e50] transition">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-lg text-white hover:bg-white hover:text-[#2c3e50] transition">
            <i className="fab fa-twitter"></i>
          </a>
          <a className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-lg text-white hover:bg-white hover:text-[#2c3e50] transition">
            <i className="fab fa-linkedin-in"></i>
          </a>
          <a className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-lg text-white hover:bg-white hover:text-[#2c3e50] transition">
            <i className="fas fa-globe"></i>
          </a>
        </div>
      </div>

      <div className="max-w-[200px]">
        <h3 className="mb-5 text-xl font-bold">ABOUT FREELANCER</h3>
        <p className="text-lg leading-relaxed">
          Freelance is a free to use, licensed Bootstrap theme created by Route
        </p>
      </div>
    </section>

    <footer className="bg-[#1a252f] text-white text-center py-6 text-base tracking-wide">
      <p>Copyright © Your Website 2021</p>
    </footer>

  </>

}
