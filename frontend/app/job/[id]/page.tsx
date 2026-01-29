"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Job = {
  id: number;
  taskName: string;
  payload: string;
  priority: string;
  status: string;
};

export default function JobDetail() {
  const params = useParams();
  const id = params.id;

  const [job, setJob] = useState<Job | null>(null);

  useEffect(() => {
    fetch(`http://localhost:5000/jobs/${id}`)
      .then((res) => res.json())
      .then(setJob);
  }, [id]);

  if (!job) return <div className="p-10">Loading...</div>;

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">{job.taskName}</h1>
      <p>Status: {job.status}</p>
      <p>Priority: {job.priority}</p>

      <h3 className="mt-4 font-semibold">Payload</h3>
      <pre className="bg-gray-100 p-4 rounded">
        {JSON.stringify(JSON.parse(job.payload), null, 2)}
      </pre>
    </div>
  );
}
