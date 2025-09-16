"use client";
import React, {
  useState,
  useRef,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useCallback,
} from "react";
import { ThemeContext } from "@/lib/context/Theme.Context";
import Counter from "../Counter";
import useCounter from "@/lib/hooks/useCounter";
import Child from "../Child";

const Parent = () => {
  // const [counter, handleDecrement, handleIncrement] = useCounter();
  // const { data, loading, error } = useCounter("https://dummyjson.com/products");
  const boxRef = useRef(null);
  const [count, setCount] = useState(0);
  const [add, setAdd ] = useState(0);
  const [search, setSearch] = useState("");
  const [items] = useState(["apple", "banana", "orange", "grape", "pear"]);
  const { theme, toggleTheme } = useContext(ThemeContext);

  // useEffect runs after paint

  // useLayoutEffect runs before paint

  //   const filteredItems = useMemo(() => {
  //     console.log("Filtering...");
  //     return items.filter((item) =>
  //       item.toLowerCase().includes(search.toLowerCase())
  //     );
  //   }, [search, items]);

  // const handleMultiply = () => {
  //   console.log("*************");
  //   return count * 10
  // };

 const handleLearning = useCallback(() => {
  console.log("*********")
 }, [])
  const handleMinus = () => {
    setAdd(add + 1)
  }
  return (
    <div>

      {/* <div>{handleMultiply}</div> */}
      {/* <div>checkMultiply</div>
      <div>{count}</div>
      <div onClick={() => setCount(count + 1)}>Add buitton</div> */}
      <div>{add}</div>
      <div onClick={handleMinus}>Minus buitton</div>
      <Child handleLearning={handleLearning} />
      {/* <h1>Expensive Value: {expensiveValue}</h1> */}
      {/* <Counter /> */}
      {/* <div className="text-[#000]">{counter}</div>
        <button onClick={handleIncrement}>Increase</button>
        <button onClick={handleDecrement}>Decreasse</button>
        {console.log("counter ", counter)} */}

      {/* <div>{count}</div>
        {console.log("theme , ", theme)}
        {theme == "light" ? <div className="text-[#000]">{"Light"}</div> :  <div>{"Dark"}</div>}
        <button onClick={toggleTheme}>Theme change</button>
        <div onClick={() =>  setCount(count + 1)}>plus</div>
      <h1>Count: {count}</h1>
      <input
        placeholder="Search fruit..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      /> */}
    </div>
  );
};

export default Parent;
