"use client";
import { useEffect, useState } from "react";
import TestimonalUserCard from "./TestinmonialUserCard";

const testimonials = [
  {
    name: "Alice Johnson",
    role: "Product Manager",
    feedback:
      "This product changed the way we work! Highly recommend to everyone.",
  },
  {
    name: "Mark Lee",
    role: "Software Engineer",
    feedback:
      "Super smooth experience. The UI is clean and the performance is top-notch.",
  },
  {
    name: "Sophia Brown",
    role: "Designer",
    feedback:
      "Love the design system and the flexibility. It saves us so much time!",
  },
];

export default function AuthTestimonial() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000); // change every 4s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-xl mx-auto p-6">
        
      <div className="bg-[#374151] rounded-[15px]  h-[258px] p-[35px] transition-all duration-500 ease-in-out">
        <div className="text-[#fff] text-[20px] leading-[35px]">{testimonials[index].feedback}</div>
        <div className="mt-6">
            <TestimonalUserCard item={testimonials[index]}  />
        </div>
      </div>

      {/* Dots Navigation */}
      <div className="flex justify-center mt-4 space-x-2">
        {testimonials.map((_, i) => (
          <span
            key={i}
            className={`h-[13px] w-[13px] rounded-full ${
              i === index ? "bg-[#374151]" : "bg-[#D9D9D9]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
