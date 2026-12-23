import 'dotenv/config';
import { connectDB } from '../config/db.js';
import { ensureSeeded } from '../data/store.js';

async function run() {
  await connectDB();
  await ensureSeeded();
  console.log('[Seed] Done.');
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
