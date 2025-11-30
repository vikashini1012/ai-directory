import axios from 'axios';

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const CACHE_KEY = 'aiToolsCache';
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour
const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 1000; // 1 second

const getAIToolsFromCache = () => {
  const cachedData = localStorage.getItem(CACHE_KEY);
  if (cachedData) {
    const { timestamp, data } = JSON.parse(cachedData);
    if (Date.now() - timestamp < CACHE_DURATION) {
      return data;
    }
  }
  return null;
};

const setAIToolsInCache = (data: any) => {
  const cacheData = {
    timestamp: Date.now(),
    data,
  };
  localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
};

export const fetchAITools = async () => {
  const cachedTools = getAIToolsFromCache();
  if (cachedTools) {
    console.log('Fetching AI tools from cache.');
    return cachedTools;
  }

  console.log('Fetching AI tools from OpenRouter API...');
  for (let i = 0; i < MAX_RETRIES; i++) {
    try {
      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model: 'google/gemini-2.0-flash-exp:free',
          messages: [
            {
              role: 'user',
              content: 'Please provide a list of 20 latest AI tools in JSON format. Each tool should have: id, name, description (50-100 words), url, category (from: newly-released, popular, code-editors, image-generation, presentations, writing-assistants, video-creation, music-generation, voice-speech, data-analysis, chatbots, search-research, productivity, cybersecurity, 3d-generation, ai-detection, ethical-ai), tags (array of 3-5 relevant tags), and popularity (a number between 0 and 100). Return ONLY a valid JSON array, with no additional text or markdown formatting.',
            },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      console.log('Raw OpenRouter response:', response.data);
      const jsonResponse = JSON.parse(response.data.choices[0].message.content);
      setAIToolsInCache(jsonResponse);
      console.log('Successfully fetched AI tools from OpenRouter.');
      return jsonResponse;
    } catch (error: any) {
      console.error(`Error fetching AI tools from OpenRouter (attempt ${i + 1}/${MAX_RETRIES}):`, error);
      if (error.response) {
        console.error('OpenRouter error response data:', error.response.data);
        console.error('OpenRouter error response status:', error.response.status);
      }
      if (i < MAX_RETRIES - 1) {
        console.log(`Retrying in ${RETRY_DELAY_MS / 1000} seconds...`);
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAY_MS));
      }
    }
  }
  console.error('Failed to fetch AI tools from OpenRouter after multiple retries.');
  return [];
};
