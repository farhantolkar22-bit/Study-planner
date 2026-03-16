"use client";

import { useEffect, useState } from "react";
import API from "../services/api";
import SessionCard from "./SessionCard";

export default function SessionList() {

  const [sessions, setSessions] = useState([]);

  const fetchSessions = async () => {
    const res = await API.get("/sessions");
    setSessions(res.data);
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  return (
    <div className="space-y-3">
      {sessions.map((session) => (
        <SessionCard
          key={session._id}
          session={session}
          refresh={fetchSessions}
        />
      ))}
    </div>
  );
}