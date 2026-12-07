import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  archiveBucket,
  isSupabaseStorageConfigured,
  supabase
} from '../config/supabase.js';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.resolve(scriptDir, '../uploads/archive');

async function migrate() {
  if (!isSupabaseStorageConfigured) {
    console.error('Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in backend/.env first.');
    process.exit(1);
  }

  const files = readdirSync(uploadDir).filter(name => name.toLowerCase().endsWith('.pdf'));

  if (!files.length) {
    console.log('No local PDFs found in backend/uploads/archive.');
    return;
  }

  for (const filename of files) {
    const buffer = readFileSync(path.join(uploadDir, filename));
    const { error } = await supabase.storage
      .from(archiveBucket)
      .upload(filename, buffer, {
        contentType: 'application/pdf',
        upsert: true
      });

    if (error) {
      console.error(`Failed ${filename}:`, error.message);
      process.exitCode = 1;
    } else {
      console.log(`Uploaded ${filename} -> ${archiveBucket}/${filename}`);
    }
  }
}

migrate();
