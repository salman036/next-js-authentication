"use client";
import { useState, useEffect, useTransition, useDeferredValue, Profiler } from "react";
import { useRouter, notFound } from "next/navigation";
import withLoader from "@/lib/HOC/withLoader";

const bigData = Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`);

const Dashboard = () => {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query); // lagging version of query

  const results = bigData.filter((item) =>
    item.toLowerCase().includes(deferredQuery.toLowerCase())
  );

  const UserWithLoader = withLoader((props) => <h1>{props.name}</h1>)


  return (
    <div >
      <UserWithLoader name="salman"  loading={false} />      
      {/* <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Type to search..."
      />

      <p>Searching for: {query}</p>
      <ul>
        {results.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul> */}
      
    </div>
  );
};

export default Dashboard;
