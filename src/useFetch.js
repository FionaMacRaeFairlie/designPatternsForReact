import { useState, useEffect } from "react";
const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  useEffect(() => {
     let isMounted = true; // Prevents memory leaks if component unmounts
    async function fetchData() {
      try {
         setLoading(true); // Ensure loading state updates on new request
        const response = await fetch(url);
         if (!response.ok) throw new Error(`HTTP Error! Status:${response.status}`);
        const result = await response.json();
        if (isMounted) setData(result);
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchData();
    return () => {
       isMounted = false; // Cleanup to prevent state updates on unmounted component
    };
  }, [url]);
  return { data, loading, error };
}
export default useFetch;