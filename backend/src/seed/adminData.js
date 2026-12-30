// Optional: copies the dashboard's sample farmers and lab records into an empty database
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { Farmer, Pathology } from '../models/admin.js';

const data = await import(new URL('../../../my-app/src/app/data/admin/initialData.js', import.meta.url));

await connectDB();
for (const [Model, rows] of [[Farmer, data.INITIAL_FARMERS], [Pathology, data.INITIAL_PATHOLOGY]]) {
  if (await Model.exists({})) console.log(`${Model.modelName}: already has data`);
  else {
    await Model.insertMany(rows.map(({ id, timestamp, ...row }) => row));
    console.log(`${Model.modelName}: ${rows.length} added`);
  }
}
await mongoose.disconnect();
