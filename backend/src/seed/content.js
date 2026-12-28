// Imports the frontend's static data (safe to run again; keeps admin edits)
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Content } from '../models/content.js';
import { SETS } from './sets.js';

await connectDB();
await Content.init();
for (const [set, [file, name]] of Object.entries(SETS)) {
  const source = (await import(new URL(`../../../my-app/src/app/data/${file}`, import.meta.url)))[name];
  if (!source) throw new Error(`${name} not found in ${file}`);
  const entries = Array.isArray(source)
    ? source.map((data, i) => [String(data.id ?? i), data])
    : Object.entries(source);
  for (const [order, [key, value]] of entries.entries()) {
    const data = Array.isArray(value) ? { items: value } : value;
    await Content.updateOne({ set, key }, { $setOnInsert: { order, data } }, { upsert: true });
  }
  console.log(`${set}: ${entries.length}`);
}
await mongoose.disconnect();
