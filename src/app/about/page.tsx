'use client'

import React from 'react';
import Image from 'next/image';

const About = () => {
  return (
    <>
    
      <main className="min-h-screen flex flex-col items-center justify-center bg-green-100 text-gray-800 px-4">
        <h1 className="text-4xl font-bold mb-4">About Foodei</h1>
        <Image
          src="/food.jpeg"
          alt="About Foodei"
          width={400}
          height={200}
          className="rounded-lg shadow-lg mb-6"
        />
        <p className="text-lg max-w-xl text-center">
          Foodei is your one-stop destination for the best food experiences. We serve fresh, hot, and tasty meals made with love.
        </p>
      </main>
    </>
  );
};

export default About;
