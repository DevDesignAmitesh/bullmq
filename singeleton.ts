import { Worker, Queue } from "bullmq";
import IORedis from "ioredis";

class BullmqManager {
  private static connection: IORedis;
  private queue: Queue;
  private static instance: BullmqManager;

  private constructor() {
    this.queue = new Queue("game");
    const worker = new Worker(
      "game",
      async (job) => {
        if (job.id) {
          console.log(job.id);
          console.log(job.data);        
          this.worker(job.id, job.data);
        }
      },
      { connection: BullmqManager.getConnection() },
    );

    worker.on("completed", (job) => {
      console.log("job completed ", job.id);
      console.log("job completed ", job.data);
    });
  }

  private static getConnection() {
    if (!BullmqManager.connection) {
      BullmqManager.connection = new IORedis({ maxRetriesPerRequest: null });
    }
    return BullmqManager.connection;
  }

  public static getInstance() {
    if (!BullmqManager.instance) {
      BullmqManager.instance = new BullmqManager();
    }
    return BullmqManager.instance;
  }

  addJobs = async () => {
    console.log("adding");

    await this.queue.add("accept_game", {
      type: "accept_game",
      payload: { choco: "hello" },
    });

    await this.queue.add("start_game", {
      type: "start_game",
      payload: { choco: "hello" },
    });
  };

  worker = (id: string, data: any) => {    
    // meat of the logic
  };  
}

export const bullmqManager = BullmqManager.getInstance();
