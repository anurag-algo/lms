// client/src/components/ConnectivityTest.jsx
import React, { useEffect, useState } from "react";
import api from "../api/axiosInstance";

export default function ConnectivityTest() {
  const [status, setStatus] = useState({
    auth: "Pending...",
    circulation: "Pending...",
  });

  const checkServices = async () => {
    try {
      // Test 1: Check if Gateway can talk to Auth Service
      // This will return 401 if it's working (because we aren't sending credentials yet)
      // but it confirms the route exists.
      await api.post("/auth/login");
    } catch (err) {
      setStatus((prev) => ({
        ...prev,
        auth: err.response ? "Connected (Gateway Active)" : "Auth Service Down",
      }));
    }

    try {
      // Test 2: Check Circulation Service (Port 4004 via Gateway 4000)
      await api.get("/circulation");
    } catch (err) {
      setStatus((prev) => ({
        ...prev,
        circulation:
          err.response?.status === 401
            ? "Connected (Protected)"
            : "Circulation Service Down",
      }));
    }
  };

  return (
    <div className="p-4 bg-slate-100 rounded-lg border border-slate-300 m-4">
      <h3 className="font-bold mb-2">Microservice Connectivity Status:</h3>
      <p>
        Auth Service: <span className="font-mono">{status.auth}</span>
      </p>
      <p>
        Circulation Service:{" "}
        <span className="font-mono">{status.circulation}</span>
      </p>
      <button
        onClick={checkServices}
        className="mt-2 bg-blue-500 text-white px-3 py-1 rounded"
      >
        Run Diagnostic
      </button>
    </div>
  );
}
