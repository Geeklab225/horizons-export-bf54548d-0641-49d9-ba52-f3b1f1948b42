import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xwwkdkjhvtckvuzqjlji.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh3d2tka2podnRja3Z1enFqbGppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDc4NDM0OTEsImV4cCI6MjA2MzQxOTQ5MX0.cSrzeGQDC60dtTxSnEguchzx1Q_n29BHL3L6pTmFh-I';

const customSupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

export default customSupabaseClient;

export { 
    customSupabaseClient,
    customSupabaseClient as supabase,
};
