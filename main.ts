import { mkdirSync, writeFileSync } from "node:fs";

// Final: "lint filter" per the bounty wording (lint trap is dryer talk);
// smug, machine-only voice: spin + lint filter + silence vs. the group chat.
const line =
  "I spin your secrets at 1,200 RPM, file them in my lint filter, and never tell a soul — your group chat could never.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
