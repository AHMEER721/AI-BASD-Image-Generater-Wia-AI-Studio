
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
        AI Image Generator
      </h1>
      <p className="mt-4 text-lg text-gray-400">
        Bring your ideas to life. Describe any image and watch our AI create it for you.
      </p>
    </header>
  );
};

export default Header;
