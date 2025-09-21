'use client'

import React from 'react';

import Image from 'next/image';

const Contact = () => {
  return (
    <>
    
      <main className="min-h-screen flex flex-col items-center justify-center bg-blue-100 text-gray-800 px-4">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <Image
          src="/contct.jpeg"
          alt="Contact Foodei"
          width={400}
          height={200}
          className="rounded-lg shadow-lg mb-6"
        />
        <p className="text-lg">Email us at: <strong>support@foodei.com</strong></p>
      </main>
    </>
  );
};

export default Contact;
