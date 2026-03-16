"use client";

import SessionForm from "../components/SessionForm";
import SessionList from "../components/SessionList";

export default function Home() {
  return (
    <main className="max-w-2xl mx-auto p-6 space-y-6">

      <h1 className="text-3xl font-bold text-center">
        Study Planner
      </h1>

      <SessionForm refresh={() => location.reload()} />

      <SessionList />

    </main>
  );
}