import React from 'react';

const Footer = () => {
  return (
    <div className="container flex flex-col mx-auto ">
      <div className="flex flex-col items-center justify-between px-4 py-3 mt-4 bg-black rounded-lg shadow-md md:flex-row">
        <div className="w-full mb-1 text-center text-white">
          © 2023 Copyright: Supervise LTD
        </div>
      </div>
    </div>
  );
};

export default Footer;
