import { MemorySyncClient } from "memorysync-sdk";

const apiKey = process.env.MEMORYSYNC_KEY;
if (!apiKey) {
  throw new Error("Set MEMORYSYNC_KEY to your server-side API key.");
}

const client = new MemorySyncClient({
  apiKey,
  baseUrl: process.env.MEMORYSYNC_BASE_URL || "https://api.memorysync.io",
  // A key created in the dashboard while a project is selected is already
  // locked to that project. Set MEMORYSYNC_PROJECT_ID only for an
  // organization-wide key. Copy the ID from the project menu in the header.
  projectId: process.env.MEMORYSYNC_PROJECT_ID || undefined,
  endUserId: "starter-user",
});

const memory = await client.add({
  text: "The user prefers concise responses.",
  source: "starter",
});
const result = await client.query({
  query: "How should I respond to this user?",
  k: 5,
});
console.log({ memory, result });
