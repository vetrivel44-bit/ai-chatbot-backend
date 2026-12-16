import test from "node:test";
import assert from "node:assert/strict";

import { isQuickReply } from "../src/utils/activityLabel.js";

// A casual message ("hi", small talk in Tamil) showed "Thought for 1s ·
// Understanding your request · Writing the answer" over its reply. The steps
// panel is only kept when there was real work to show.
test("a reply with no thinking, or only a moment of it, has no steps panel", () => {
  assert.equal(isQuickReply({}), true);
  assert.equal(isQuickReply({ reasoning: "Greeting; reply warmly.", durationMs: 900 }), true);
  assert.equal(isQuickReply({ reasoning: "short note" }), true);
});

test("real work keeps the panel: a search, the council, or thinking that took a while", () => {
  assert.equal(isQuickReply({ searched: true }), false);
  assert.equal(isQuickReply({ searching: true }), false);
  assert.equal(isQuickReply({ hasCouncil: true }), false);
  assert.equal(isQuickReply({ reasoning: "Working through the proof step by step.", durationMs: 8000 }), false);
  assert.equal(isQuickReply({ reasoning: "x".repeat(1200) }), false);
});
