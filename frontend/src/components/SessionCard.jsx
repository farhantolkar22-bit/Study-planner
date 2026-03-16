"use client";

import API from "../services/api";

export default function SessionCard({ session, refresh }) {

  const deleteSession = async () => {
    await API.delete(`/sessions/${session._id}`);
    refresh();
  };

  const markCompleted = async () => {
    await API.put(`/sessions/${session._id}`, {
      status: "completed",
    });
    refresh();
  };

  const editSession = async () => {
    const newTitle = prompt("Edit session title", session.title);

    if (!newTitle) return;

    await API.put(`/sessions/${session._id}`, {
      title: newTitle,
    });

    refresh();
  };

  return (
    <div className="border p-4 rounded shadow flex justify-between items-center">

      <div>
        <h2 className="font-bold text-lg">{session.title}</h2>

        <p>{session.subject}</p>

        <p>{new Date(session.date).toLocaleDateString()}</p>

        <p>{session.duration} hours</p>

        <p className={session.status === "completed" ? "text-green-600" : "text-yellow-600"}>
          {session.status}
        </p>
      </div>

      <div className="flex gap-2">

        <button
          onClick={editSession}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Edit
        </button>

        <button
          onClick={markCompleted}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Complete
        </button>

        <button
          onClick={deleteSession}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>

      </div>
    </div>
  );
}