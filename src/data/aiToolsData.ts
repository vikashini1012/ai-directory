export interface AITool {
  id: string;
  name: string;
  description: string;
  url: string;
  logo_url?: string;
  category: string;
  tags: string[];
  date_added: string;
  popularity: number;
  created_at: string;
  updated_at: string;
}

export const aiToolsData: AITool[] = [
  {
    "id": "1",
    "name": "Claude 3",
    "description": "Advanced AI assistant with superior reasoning and creative capabilities",
    "url": "https://claude.ai",
    "category": "newly-released",
    "tags": ["Conversational AI", "Reasoning", "Creative Writing"],
    "popularity": 95,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "2",
    "name": "Gemini Ultra",
    "description": "Google's most capable multimodal AI model for complex tasks",
    "url": "https://gemini.google.com",
    "category": "newly-released",
    "tags": ["Multimodal", "Google", "Advanced AI"],
    "popularity": 90,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "3",
    "name": "Sora",
    "description": "OpenAI's text-to-video model creating realistic and imaginative scenes",
    "url": "https://openai.com/sora",
    "category": "newly-released",
    "tags": ["Video Generation", "OpenAI", "Text-to-Video"],
    "popularity": 88,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "4",
    "name": "Devin AI",
    "description": "World's first AI software engineer that can code, debug, and deploy",
    "url": "https://devin.ai",
    "category": "newly-released",
    "tags": ["Coding", "Software Engineering", "Autonomous"],
    "popularity": 85,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "5",
    "name": "Figure 01",
    "description": "Humanoid robot with advanced AI for real-world tasks",
    "url": "https://figure.ai",
    "category": "newly-released",
    "tags": ["Robotics", "Humanoid", "Physical AI"],
    "popularity": 82,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "6",
    "name": "Meta Llama 3",
    "description": "Open-source large language model with enhanced performance",
    "url": "https://llama.meta.com",
    "category": "newly-released",
    "tags": ["Open Source", "LLM", "Meta"],
    "popularity": 80,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "7",
    "name": "Runway Gen-3",
    "description": "Next-generation AI video generation with unprecedented quality",
    "url": "https://runwayml.com",
    "category": "newly-released",
    "tags": ["Video Generation", "Creative AI", "Professional"],
    "popularity": 78,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "8",
    "name": "Anthropic Artifacts",
    "description": "Interactive content creation within Claude conversations",
    "url": "https://claude.ai",
    "category": "newly-released",
    "tags": ["Interactive", "Content Creation", "Claude"],
    "popularity": 75,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "9",
    "name": "Perplexity Pro",
    "description": "Advanced AI search with real-time information and citations",
    "url": "https://perplexity.ai",
    "category": "newly-released",
    "tags": ["Search", "Real-time", "Citations"],
    "popularity": 72,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "10",
    "name": "Ideogram 2.0",
    "description": "AI image generator excelling at text rendering in images",
    "url": "https://ideogram.ai",
    "category": "newly-released",
    "tags": ["Image Generation", "Text Rendering", "Design"],
    "popularity": 70,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "11",
    "name": "ChatGPT",
    "description": "The revolutionary AI chatbot that started the conversational AI boom",
    "url": "https://chat.openai.com",
    "category": "popular",
    "tags": ["Conversational AI", "OpenAI", "General Purpose"],
    "popularity": 100,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "12",
    "name": "Midjourney",
    "description": "Premium AI art generator known for artistic and creative outputs",
    "url": "https://midjourney.com",
    "category": "popular",
    "tags": ["Image Generation", "Artistic", "Creative"],
    "popularity": 98,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "13",
    "name": "GitHub Copilot",
    "description": "AI pair programmer that helps write code faster and smarter",
    "url": "https://github.com/features/copilot",
    "category": "popular",
    "tags": ["Coding", "GitHub", "Productivity"],
    "popularity": 96,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "14",
    "name": "Notion AI",
    "description": "AI-powered writing assistant integrated into the popular productivity platform",
    "url": "https://notion.so/ai",
    "category": "popular",
    "tags": ["Writing", "Productivity", "Note-taking"],
    "popularity": 94,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "15",
    "name": "Jasper",
    "description": "AI content creation platform for marketing teams and businesses",
    "url": "https://jasper.ai",
    "category": "popular",
    "tags": ["Content Marketing", "Business", "Copywriting"],
    "popularity": 92,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "16",
    "name": "Stable Diffusion",
    "description": "Open-source text-to-image AI model with massive community support",
    "url": "https://stability.ai",
    "category": "popular",
    "tags": ["Image Generation", "Open Source", "Community"],
    "popularity": 90,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "17",
    "name": "Grammarly",
    "description": "AI-powered writing assistant for grammar, style, and clarity",
    "url": "https://grammarly.com",
    "category": "popular",
    "tags": ["Writing", "Grammar", "Editing"],
    "popularity": 88,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "18",
    "name": "Canva AI",
    "description": "Design platform with integrated AI tools for graphics and presentations",
    "url": "https://canva.com",
    "category": "popular",
    "tags": ["Design", "Graphics", "Presentations"],
    "popularity": 86,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "19",
    "name": "Copy.ai",
    "description": "AI copywriting tool for marketing content and sales copy",
    "url": "https://copy.ai",
    "category": "popular",
    "tags": ["Copywriting", "Marketing", "Sales"],
    "popularity": 84,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "20",
    "name": "Loom AI",
    "description": "Screen recording with AI-powered summaries and insights",
    "url": "https://loom.com",
    "category": "popular",
    "tags": ["Screen Recording", "Summaries", "Communication"],
    "popularity": 82,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "21",
    "name": "Meshy AI",
    "description": "Generate 3D models from text and images in seconds.",
    "url": "https://meshy.ai",
    "category": "3d-generation",
    "tags": ["3D", "Text-to-3D", "Image-to-3D"],
    "popularity": 85,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "22",
    "name": "3D AI Studio",
    "description": "Generate detailed 3D models and textures from text or images.",
    "url": "https://3daistudio.com",
    "category": "3d-generation",
    "tags": ["3D", "Text-to-3D", "Image-to-3D"],
    "popularity": 82,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "23",
    "name": "Rodin by Hyper 3D",
    "description": "Free AI tool that creates 3D models from text and images.",
    "url": "https://hyper3d.ai",
    "category": "3d-generation",
    "tags": ["3D", "Text-to-3D", "Image-to-3D", "Free"],
    "popularity": 80,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "24",
    "name": "GPTZero",
    "description": "One of the most accurate and popular detectors for AI-generated text.",
    "url": "https://gptzero.me",
    "category": "ai-detection",
    "tags": ["AI Detection", "Text Analysis", "Authenticity"],
    "popularity": 90,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "25",
    "name": "Winston AI",
    "description": "Recognized for its high accuracy rates and its ability to integrate with other platforms.",
    "url": "https://winston.ai",
    "category": "ai-detection",
    "tags": ["AI Detection", "Plagiarism", "Education"],
    "popularity": 88,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "26",
    "name": "AI Fairness 360 (AIF360)",
    "description": "An extensible toolkit from IBM that provides metrics and algorithms to detect and mitigate unwanted bias.",
    "url": "https://aif360.mybluemix.net/",
    "category": "ethical-ai",
    "tags": ["Ethical AI", "Fairness", "Bias Detection", "IBM"],
    "popularity": 92,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  },
  {
    "id": "27",
    "name": "Fairlearn",
    "description": "A Python library from Microsoft for assessing and improving the fairness of machine learning models.",
    "url": "https://fairlearn.org/",
    "category": "ethical-ai",
    "tags": ["Ethical AI", "Fairness", "Bias Detection", "Microsoft"],
    "popularity": 90,
    "date_added": "2025-08-29T12:00:00.000Z",
    "created_at": "2025-08-29T12:00:00.000Z",
    "updated_at": "2025-08-29T12:00:00.000Z"
  }
]