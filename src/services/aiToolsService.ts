import { supabase } from '@/integrations/supabase/client';
import { AITool } from '@/data/aiToolsData'; // Assuming AITool interface is here

const logEvent = async (eventType: string, message: string) => {
  const { error } = await supabase.from('log_entries').insert({ event_type: eventType, message });
  if (error) {
    console.error('Error logging event:', error);
  }
};

export const fetchAITools = async () => {
  const { data, error } = await supabase.from('ai_tools').select('*').order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching AI tools from Supabase:', error);
    return [];
  }

  return data;
};

export const syncAIToolsWithSupabase = async (tools: AITool[]) => {
  let addedCount = 0;
  let updatedCount = 0;

  for (const tool of tools) {
    try {
      // Check if tool already exists by name or URL
      const { data: existingTool } = await supabase
        .from('ai_tools')
        .select('id')
        .or(`name.eq.${tool.name},url.eq.${tool.url}`)
        .single();

      if (existingTool) {
        // Update existing tool
        const { error: updateError } = await supabase
          .from('ai_tools')
          .update({
            description: tool.description,
            logo_url: tool.logo_url,
            category: tool.category,
            tags: tool.tags,
            popularity: tool.popularity,
            updated_at: new Date().toISOString(),
          })
          .eq('id', existingTool.id);

        if (!updateError) {
          updatedCount++;
          await logEvent('TOOL_UPDATED', `Tool updated: ${tool.name}`);
        } else {
          console.error(`Error updating tool ${tool.name}:`, updateError);
          await logEvent('ERROR', `Failed to update tool: ${tool.name} - ${updateError.message}`);
        }
      } else {
        // Insert new tool
        const { error: insertError } = await supabase
          .from('ai_tools')
          .insert({
            id: tool.id || undefined, // Supabase will generate if not provided
            name: tool.name,
            description: tool.description,
            url: tool.url,
            logo_url: tool.logo_url,
            category: tool.category,
            tags: tool.tags,
            popularity: tool.popularity,
            date_added: new Date().toISOString(),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          });

        if (!insertError) {
          addedCount++;
          await logEvent('TOOL_ADDED', `New tool added: ${tool.name}`);
        } else {
          console.error(`Error inserting tool ${tool.name}:`, insertError);
          await logEvent('ERROR', `Failed to add tool: ${tool.name} - ${insertError.message}`);
        }
      }
    } catch (toolError) {
      console.error(`Error processing tool ${tool.name}:`, toolError);
      await logEvent('ERROR', `Error processing tool ${tool.name}: ${toolError.message}`);
    }
  }

  console.log(`Sync complete: Added ${addedCount} new tools, updated ${updatedCount} existing tools.`);
  await logEvent('SYNC_COMPLETE', `Sync complete: Added ${addedCount} new tools, updated ${updatedCount} existing tools.`);
  return { addedCount, updatedCount };
};
