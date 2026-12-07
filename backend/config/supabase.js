import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL?.trim();
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

export const archiveBucket = process.env.SUPABASE_STORAGE_BUCKET?.trim() || 'archive-pdfs';
export const isSupabaseStorageConfigured = Boolean(supabaseUrl && supabaseServiceKey);

export const supabase = isSupabaseStorageConfigured
  ? createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false
      }
    })
  : null;
