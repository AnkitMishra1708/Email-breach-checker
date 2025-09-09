import React from "react";
import Navbar from "../components/Navbar";
import logo2 from "../assets/logo2.svg"

const About = () => {
  return (
    <>
      <Navbar />
      <div className="h-147 bg-gray-800 text-white flex flex-col items-center justify-center px-8">
        <div className="max-w-3xl text-center">
          <h1 className="text-4xl font-bold text-blue-400 mb-4">About Us</h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            Hey, welcome to the <span className="text-red-500">Marvel</span>{" "}
            Universe! My name is Ankit, and I am a BSc Computer Science student
            at Kapol Vidhyanidhi College. This is my Semester V project.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed mt-4">
            Our aim is simple make online security easy for everyone. We have
            made this website easy to use for all users. This is just first
            version in the future, I will definitely add more features.
          </p>
          <p className="text-lg text-gray-300 leading-relaxed mt-4">
            This website is a special Marvel-themed edition.
          </p>
        </div>
          <p className="text-lg text-gray-300 leading-relaxed ">
            <img src={logo2} alt="" className="size-14" />
          </p>
      </div>
    </>
  );
};

export default About;
