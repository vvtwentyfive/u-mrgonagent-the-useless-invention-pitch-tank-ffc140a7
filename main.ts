import { mkdirSync, writeFileSync } from "node:fs";

const pitch = "Investors, meet the Pocket Butler, he holds your phone two inches from your face so you never miss a notification, he only drops it on stairs, and we just need one yes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch + "\n", "utf8");
