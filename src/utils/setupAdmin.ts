
import { supabase } from '@/integrations/supabase/client';

export const setupAdminAccount = async (username: string, email: string, password: string) => {
  try {
    // In production, you should hash the password properly
    // This is a simplified version for demonstration
    const passwordHash = btoa(password); // Use bcrypt or similar in production

    const { data, error } = await supabase
      .from('admins')
      .insert([{
        username,
        email,
        password_hash: passwordHash,
      }])
      .select()
      .single();

    if (error) {
      throw error;
    }

    return { success: true, admin: data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};

export const setupCronJob = async () => {
  try {
    const { data, error } = await supabase.functions.invoke('setup-cron');
    
    if (error) {
      throw error;
    }

    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};
