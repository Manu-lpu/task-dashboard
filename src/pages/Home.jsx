import { useState, useEffect } from "react";

export default function Home() {
  const [advice, setAdvice] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdvice = async () => {
      try {
        const res = await fetch("https://api.adviceslip.com/advice");
        const data = await res.json();
        setAdvice(data.slip.advice);
      } catch (error) {
        console.error("Error fetching advice:", error);
        setAdvice("Failed to load advice.");
      } finally {
        setLoading(false);
      }
    };

    fetchAdvice();
  }, []);

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Welcome to Your Dashboard
      </h1>

      {loading ? (
        <p className="text-gray-500">Loading advice...</p>
      ) : (
        <div className="bg-white p-6 rounded-lg shadow-md max-w-xl">
          <p className="text-gray-700 italic">"{advice}"</p>
        </div>
      )}
    </div>
  );
}