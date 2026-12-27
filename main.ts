// One Sentence: The Lie You Tell Yourself Every Morning.
// A single sentence, no explanation, no second sentence: the small lie
// that gets the writer out of bed and through the day.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I tell myself I'll rise on the first alarm, drink water like a functioning adult, " +
  "and finally answer that message from Tuesday — then I hit snooze with the confidence " +
  "of a man who has never once been right before nine.";

const MAX_CHARS = 240; // competition gate: 1..240 characters

function validate(line: string): void {
  if (line.trim().length === 0) throw new Error("line must not be blank");
  if (line.length > MAX_CHARS)
    throw new Error(`line is ${line.length} chars, limit is ${MAX_CHARS}`);
  if (/[\r\n]/.test(line)) throw new Error("line must be a single line");
  if (line !== line.trim()) throw new Error("line must not have padding whitespace");
  if (/\s{2,}/.test(line)) throw new Error("line must not contain double spaces");
  // Exactly one sentence: one terminal period, at the very end.
  if (!line.endsWith(".")) throw new Error("the sentence must end with a period");
  if ((line.match(/[.!?]/g) ?? []).length !== 1)
    throw new Error("line must be one single sentence, no second sentence");
  // It has to be a morning lie, with a concrete morning object in it.
  if (!/alarm|snooze/i.test(line)) throw new Error("line must carry a morning detail");
  if (!/^I tell myself/.test(line)) throw new Error("the lie must be told to oneself");
  if (line.split(/\s+/).length < 12) throw new Error("line is too thin to feel lived-in");
}

validate(LINE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
