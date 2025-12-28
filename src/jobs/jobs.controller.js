import { jobQueue } from "./job.queue.js";

export const createJob = async (req, res) => {
  const { task } = req.body;
  if (!task) return res.status(400).json({ message: "Task required" });

  const job = await jobQueue.add("task", { task });

  res.status(201).json({ jobId: job.id, status: "queued" });
};
