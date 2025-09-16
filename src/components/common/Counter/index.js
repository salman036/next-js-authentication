"use client";
import React, { useRef } from "react";

const Counter = () => {
  const count = useRef(0);
  const handlIncrment = () => {
    count.current += 1;
    console.log("counr ", count.current)
  };
  return (
    <div>
      <div>{`${count.current}`}</div>
      <div className="hover:pointer" onClick={handlIncrment}>Counter</div>

    </div>
  );
};

export default Counter;
