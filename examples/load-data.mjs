import { readFile } from "node:fs/promises";
const data=JSON.parse(await readFile(new URL("../latest/ai-work-summary.json",import.meta.url),"utf8"));
console.log({revision:data.datasetRevision,rows:data.stats.totalPublicReady,fingerprint:data.publicInventoryFingerprint});
