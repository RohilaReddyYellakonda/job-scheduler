"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Job = {
  id: number;
  taskName: string;
  payload: string;
  priority: string;
  status: string;
};

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [form, setForm] = useState({
    taskName: "",
    payload: "{}",
    priority: "Low",
  });

  const loadJobs = async () => {
    const res = await fetch("http://localhost:5000/jobs");
    const data = await res.json();
    setJobs(data);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const createJob = async () => {
    await fetch("http://localhost:5000/jobs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        taskName: form.taskName,
        payload: JSON.parse(form.payload),
        priority: form.priority,
      }),
    });
    loadJobs();
  };

  const runJob = async (id: number) => {
    await fetch(`http://localhost:5000/run-job/${id}`, { method: "POST" });
    loadJobs();
  };

  const filteredJobs = jobs.filter(
    (j) =>
      (!statusFilter || j.status === statusFilter) &&
      (!priorityFilter || j.priority === priorityFilter)
  );

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Job Scheduler Dashboard</h1>

      <div className="space-y-2 mb-6">
        <input
          className="border p-2 w-full"
          placeholder="Task Name"
          onChange={(e) => setForm({ ...form, taskName: e.target.value })}
        />
        <textarea
          className="border p-2 w-full"
          placeholder="Payload (JSON)"
          onChange={(e) => setForm({ ...form, payload: e.target.value })}
        />
        <select
          className="border p-2"
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <button
          onClick={createJob}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create Job
        </button>
      </div>

      <div className="flex gap-4 mb-4">
        <select
          className="border p-2"
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="pending">pending</option>
          <option value="running">running</option>
          <option value="completed">completed</option>
        </select>

        <select
          className="border p-2"
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="">All Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      <table className="border w-full">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">ID</th>
            <th className="border p-2">Task</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Priority</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredJobs.map((job) => (
            <tr key={job.id}>
              <td className="border p-2">{job.id}</td>
              <td className="border p-2">
                <Link href={`/job/${job.id}`} className="text-blue-600">
                  {job.taskName}
                </Link>
              </td>
              <td className="border p-2">{job.status}</td>
              <td className="border p-2">{job.priority}</td>
              <td className="border p-2">
                <button
                  onClick={() => runJob(job.id)}
                  className="bg-green-600 text-white px-2 py-1 rounded"
                >
                  Run Job
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
