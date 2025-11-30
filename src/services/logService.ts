import { supabase } from '@/integrations/supabase/client';

export interface LogEntry {
  id: string;
  timestamp: string;
  event_type: string;
  message: string;
}

export const fetchLogEntries = async () => {
  const { data, error } = await supabase.from('log_entries').select('*').order('timestamp', { ascending: false });

  if (error) {
    console.error('Error fetching log entries:', error);
    return [];
  }

  return data;
};
