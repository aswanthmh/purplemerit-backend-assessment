import { Queue, Worker, QueueScheduler } from "bullmq";
import IORedis from "ioredis";

const connection = new IORedis();

export const jobQueue = new Queue("jobs", { connection });
new QueueScheduler("jobs", { connection });

// Worker to process jobs
export const worker = new Worker(
  "jobs",
  async (job) => {
    console.log("Processing job:", job.id, job.data);
    // simulate code execution
    await new Promise((res) => setTimeout(res, 2000));
    return { result: `Executed ${job.data.task}` };
  },
  { connection }
);

worker.on("completed", (job, returnvalue) => {
  console.log(`Job completed: ${job.id} =>`, returnvalue);
});

worker.on("failed", (job, err) => {
  console.log(`Job failed: ${job.id} =>`, err.message);
});
