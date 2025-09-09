import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="bg-gray-900 text-gray-400 flex items-center justify-center h-[20vh]">
        <p className="text-sm">
          © {new Date().getFullYear()} Email Breach Checker. All rights
          reserved.
        </p>
      </footer>
    </>
  );
};

export default Footer;
