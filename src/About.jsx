import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="text-center">
      <h1 className="">About Page</h1>
      <Link
        to="/"
        className="inline-block bg-blue-500 text-white px-2 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Go to About Page
      </Link>
    </div>
  );
}

export default About;
