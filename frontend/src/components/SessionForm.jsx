"use client";

import { useState } from "react";
import API from "../services/api";

export default function SessionForm({ refresh }) {
  const [form, setForm] = useState({
    title: "",
    subject: "",
    date: "",
    duration: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/sessions", form);

    setForm({
      title: "",
      subject: "",
      date: "",
      duration: "",
    });

    refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        name="title"
        placeholder="Session Title"
        className="border p-2 w-full"
        value={form.title}
        onChange={handleChange}
      />

      <input
        name="subject"
        placeholder="Subject"
        className="border p-2 w-full"
        value={form.subject}
        onChange={handleChange}
      />

      <input
        type="date"
        name="date"
        className="border p-2 w-full"
        value={form.date}
        onChange={handleChange}
      />

      <input
        type="number"
        name="duration"
        placeholder="Duration"
        className="border p-2 w-full"
        value={form.duration}
        onChange={handleChange}
      />

      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Add Session
      </button>
    </form>
  );
}