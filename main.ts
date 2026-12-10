import { mkdirSync, writeFileSync } from "node:fs";

// A short, warm letter to a friend after their first crypto mistake.
const ENTRY = `Hey —

I know that sick, stomach-drop feeling. You clicked, you believed, and then the number kept falling, and then the money was gone, and the shame showed up right behind it. I've been there. It doesn't mean you're stupid. It means you trusted something before you understood it. That's how most of us learn.

Here's the one thing I wish someone had told me: never put in money you can't afford to lose — not a rule on a poster, but a promise to yourself. Only risk what you can walk away from. That's the amount you can think clearly about.

This stings, and it will for a while. But a first mistake is tuition, not a verdict. You get to keep going, slower and wiser. I'm here.

— Me`;

// Gate self-check: 1-700 characters, not only whitespace (trailing newline counted).
const OUTPUT = ENTRY + "\n";
if (OUTPUT.length < 1 || OUTPUT.length > 700) {
  throw new Error(`entry length ${OUTPUT.length} out of range 1-700`);
}
if (OUTPUT.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", OUTPUT, "utf8");
