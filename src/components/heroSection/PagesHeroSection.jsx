import React from "react";

const HeroSection = ({ title }) => {
  return (
    <div className="relative h-[300px]">
      <img
        src="/images/hero.jpg"
        alt={title}
        className="object-cover w-full h-full"
      />
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-bold text-white mb-4">{title}</h1>
        <div className="flex items-center gap-2 text-white">
          <a href="/" className="hover:text-primary">
            Home
          </a>
          <span>›</span>
          <span>{title}</span>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
