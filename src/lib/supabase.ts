import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://avjsqrruqhojvmsyypcr.supabase.co';
const supabasePublishableKey = 'sb_publishable_62AJei6OyUUZMclLF7jcDA_uEloR2Vk';

export const supabase = createClient(supabaseUrl, supabasePublishableKey);
