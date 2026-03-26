import { bullmqManager } from "./singeleton"

async function addJobs() {
  bullmqManager.addJobs()
}

setInterval(addJobs, 1000)