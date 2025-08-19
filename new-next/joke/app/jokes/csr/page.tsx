"use client";

import SignIn from "@/app/components/sign-in";
import { signOut, useSession } from "next-auth/react"; 
import { useState } from "react";

export default function HomePage() {
  const [topic, setTopic] = useState("");
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(false);

  const { data: session, status } = useSession();

  async function handleGenerateJoke() {
    setLoading(true);
    setJoke("");

    try {
      const res = await fetch("/api/generate-joke", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });

      const data = await res.json();
      setJoke(data.joke);
    } catch (err) {
      console.error(err);
      setJoke("went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-6">
      <h1 className="text-3xl font-bold">AI Joke Generator 🤖😂</h1>

      {session ? (
        <p className="text-lg">Welcome, {session.user?.name || "User"} 👋</p>
      ) : (
        <p className="text-lg">Please sign in to generate jokes</p>
      )}

     {session && (
        <>
          <input
            type="text"
            placeholder="Enter a topic (e.g. cats)"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="border p-2 rounded w-64 text-black"
          />

          <button
            onClick={handleGenerateJoke}
            disabled={!topic || loading}
            className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            {loading ? "Generating..." : "Generate Joke"}
          </button>

          {joke && (
            <p className="text-xl text-center mt-4 bg-gray-800 p-3 rounded-lg">
              {joke}
            </p>
          )}
        </>
      )}

      {session ? (
        <button
          onClick={() => signOut()}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Sign out
        </button>
      ) : (
        <SignIn />
      )}
    </main>
  );
}
