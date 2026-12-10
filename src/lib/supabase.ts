import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://zwvzzzqmnjqubaijylsf.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_cf_qdPXnbycfTubord-gmw_ljs7wbMy';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
