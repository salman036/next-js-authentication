import React, { useState, useEffect } from "react";
import API from "../axios/axios.instance";

const useCounter = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleGetData = async () => {
    const result  = await API.get(url);
    setData(result)
  }

  useEffect(() => {
    // let isMounted = true;
    handleGetData()
  }, []);

  return {data, loading, error}
};

export default useCounter;
