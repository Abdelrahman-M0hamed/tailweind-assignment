import React from "react";

export default function Contact() {
  return <>
    <section className="py-[90px]">
  <div className="w-4/5 max-w-[600px] mx-auto text-center">

    <h2 className="text-4xl font-bold text-[#2c3e50] mb-4">
      CONTACT SECTION
    </h2>

    <div className="flex items-center justify-center gap-3 mb-6">
      <span className="w-20 h-1 rounded bg-[#2c3e50]"></span>
      <span className="text-lg text-[#2c3e50]">★</span>
      <span className="w-20 h-1 rounded bg-[#2c3e50]"></span>
    </div>

    <form className="mt-12 text-left">
      <div className="mb-6">
        <input
          type="text"
          placeholder="userName"
          className="w-full border-b border-gray-300 p-2 text-sm outline-none"
        />
      </div>

      <div className="mb-6">
        <input
          type="number"
          placeholder="userAge"
          className="w-full border-b border-gray-300 p-2 text-sm outline-none"
        />
      </div>

      <div className="mb-6">
        <input
          type="email"
          placeholder="userEmail"
          className="w-full border-b border-gray-300 p-2 text-sm outline-none"
        />
      </div>

      <div className="mb-6">
        <input
          type="password"
          placeholder="userPassword"
          className="w-full border-b border-gray-300 p-2 text-sm outline-none"
        />
      </div>

      <button
        type="submit"
        className="bg-[#1abc9c] text-white px-5 py-3 rounded-md text-sm font-medium cursor-pointer"
      >
        send Message
      </button>
    </form>

  </div>
</section>

 </>
}
