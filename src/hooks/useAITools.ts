import { useState, useEffect } from 'react';
import { fetchAITools } from '@/services/aiToolsService';
import { AITool } from '@/data/aiToolsData';

export const useAITools = () => {
  const [tools, setTools] = useState<AITool[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getAITools = async () => {
      setLoading(true);
      try {
        const fetchedTools = await fetchAITools();
        setTools(fetchedTools);
      } catch (err) {
        setError('Failed to fetch AI tools.');
      }
      setLoading(false);
    };

    getAITools();
  }, []);

  const refetch = async () => {
    setLoading(true);
    setError(null);
    try {
      const fetchedTools = await fetchAITools();
      setTools(fetchedTools);
    } catch (err) {
      setError('Failed to fetch AI tools.');
    }
    setLoading(false);
  };

  return { tools, loading, error, refetch };
};
