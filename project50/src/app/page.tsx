import React from "react";
import Image from "next/image";

const Home = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-8">
        Welcome to Bat & Ball Store
      </h1>

      {/* Bat Section */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-12 border p-6 rounded-lg shadow">
        {/* Text Left */}
        <div className="md:w-1/2">
          <h2 className="text-2xl font-semibold">Cricket Bat</h2>
          <p className="mt-2">
            High-quality wooden bat for professional play. Perfect balance and
            strong grip.
          </p>
          <p className="text-green-600 font-bold mt-3 text-xl">$50</p>
        </div>
        {/* Image Right */}
        <div className="md:w-1/2 flex justify-center mt-4 md:mt-0">
          <Image
            src="/e.jpeg"
            alt="Bat"
            width={300}
            height={200}
            className="rounded-lg shadow"
          />
        </div>
      </div>

      {/* Ball Section */}
      <div className="flex flex-col md:flex-row items-center justify-between border p-6 rounded-lg shadow">
        {/* Text Left */}
        <div className="md:w-1/2">
          <h2 className="text-2xl font-semibold">Cricket Ball</h2>
          <p className="mt-2">
            Durable leather ball, hand-stitched for long-lasting matches.
          </p>
          <p className="text-green-600 font-bold mt-3 text-xl">$10</p>
        </div>
        {/* Image Right */}
        <div className="md:w-1/2 flex justify-center mt-4 md:mt-0">
          <Image
            src="/ff.jpeg"
            alt="Ball"
            width={300}
            height={200}
            className="rounded-lg shadow"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
