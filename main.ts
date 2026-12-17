// The cat has taken over the inbox while its human is on vacation.
// It composes the auto-reply from the three facts it cares about.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

class Inbox {
  private facts: string[] = [];

  note(fact: string): this {
    this.facts.push(fact);
    return this;
  }

  reply(): string {
    return "Auto-reply: " + this.facts.join("; ") + ".";
  }
}

const reply = new Inbox()
  .note("my human is on vacation")
  .note("I am asleep on their keyboard")
  .note("your email has been read, judged, and sat on")
  .note("for emergencies, shake the treat bag")
  .reply();

if (reply.length < 1 || reply.length > 200) {
  throw new Error(`reply is ${reply.length} characters, outside 1..200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outDir, { recursive: true });
await writeFile(join(outDir, "entry.txt"), reply + "\n", "utf8");
console.log(`${reply.length} chars: ${reply}`);
