-- Clear existing sample data first
DELETE FROM public.ai_tools WHERE name LIKE 'Sample Tool%';

-- Insert AI tools data organized by categories
-- Newly Released Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('Claude 3', 'Advanced AI assistant with superior reasoning and creative capabilities', 'https://claude.ai', 'newly-released', ARRAY['Conversational AI', 'Reasoning', 'Creative Writing'], 95),
('Gemini Ultra', 'Google''s most capable multimodal AI model for complex tasks', 'https://gemini.google.com', 'newly-released', ARRAY['Multimodal', 'Google', 'Advanced AI'], 90),
('Sora', 'OpenAI''s text-to-video model creating realistic and imaginative scenes', 'https://openai.com/sora', 'newly-released', ARRAY['Video Generation', 'OpenAI', 'Text-to-Video'], 88),
('Devin AI', 'World''s first AI software engineer that can code, debug, and deploy', 'https://devin.ai', 'newly-released', ARRAY['Coding', 'Software Engineering', 'Autonomous'], 85),
('Figure 01', 'Humanoid robot with advanced AI for real-world tasks', 'https://figure.ai', 'newly-released', ARRAY['Robotics', 'Humanoid', 'Physical AI'], 82),
('Meta Llama 3', 'Open-source large language model with enhanced performance', 'https://llama.meta.com', 'newly-released', ARRAY['Open Source', 'LLM', 'Meta'], 80),
('Runway Gen-3', 'Next-generation AI video generation with unprecedented quality', 'https://runwayml.com', 'newly-released', ARRAY['Video Generation', 'Creative AI', 'Professional'], 78),
('Anthropic Artifacts', 'Interactive content creation within Claude conversations', 'https://claude.ai', 'newly-released', ARRAY['Interactive', 'Content Creation', 'Claude'], 75),
('Perplexity Pro', 'Advanced AI search with real-time information and citations', 'https://perplexity.ai', 'newly-released', ARRAY['Search', 'Real-time', 'Citations'], 72),
('Ideogram 2.0', 'AI image generator excelling at text rendering in images', 'https://ideogram.ai', 'newly-released', ARRAY['Image Generation', 'Text Rendering', 'Design'], 70);

-- Popular Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('ChatGPT', 'The revolutionary AI chatbot that started the conversational AI boom', 'https://chat.openai.com', 'popular', ARRAY['Conversational AI', 'OpenAI', 'General Purpose'], 100),
('Midjourney', 'Premium AI art generator known for artistic and creative outputs', 'https://midjourney.com', 'popular', ARRAY['Image Generation', 'Artistic', 'Creative'], 98),
('GitHub Copilot', 'AI pair programmer that helps write code faster and smarter', 'https://github.com/features/copilot', 'popular', ARRAY['Coding', 'GitHub', 'Productivity'], 96),
('Notion AI', 'AI-powered writing assistant integrated into the popular productivity platform', 'https://notion.so/ai', 'popular', ARRAY['Writing', 'Productivity', 'Note-taking'], 94),
('Jasper', 'AI content creation platform for marketing teams and businesses', 'https://jasper.ai', 'popular', ARRAY['Content Marketing', 'Business', 'Copywriting'], 92),
('Stable Diffusion', 'Open-source text-to-image AI model with massive community support', 'https://stability.ai', 'popular', ARRAY['Image Generation', 'Open Source', 'Community'], 90),
('Grammarly', 'AI-powered writing assistant for grammar, style, and clarity', 'https://grammarly.com', 'popular', ARRAY['Writing', 'Grammar', 'Editing'], 88),
('Canva AI', 'Design platform with integrated AI tools for graphics and presentations', 'https://canva.com', 'popular', ARRAY['Design', 'Graphics', 'Presentations'], 86),
('Copy.ai', 'AI copywriting tool for marketing content and sales copy', 'https://copy.ai', 'popular', ARRAY['Copywriting', 'Marketing', 'Sales'], 84),
('Loom AI', 'Screen recording with AI-powered summaries and insights', 'https://loom.com', 'popular', ARRAY['Screen Recording', 'Summaries', 'Communication'], 82);

-- Code Editors Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('Cursor', 'AI-first code editor built for pair programming with AI', 'https://cursor.sh', 'code-editors', ARRAY['Code Editor', 'Pair Programming', 'AI-first'], 95),
('Replit Ghostwriter', 'AI coding assistant integrated into the cloud IDE', 'https://replit.com', 'code-editors', ARRAY['Cloud IDE', 'Code Completion', 'Collaboration'], 90),
('Tabnine', 'AI code completion tool supporting all major programming languages', 'https://tabnine.com', 'code-editors', ARRAY['Code Completion', 'Multi-language', 'IDE Plugin'], 88),
('Codeium', 'Free AI coding assistant with autocomplete and chat features', 'https://codeium.com', 'code-editors', ARRAY['Free', 'Autocomplete', 'Chat', 'Multi-language'], 86),
('Sourcegraph Cody', 'AI coding assistant that understands your entire codebase', 'https://sourcegraph.com/cody', 'code-editors', ARRAY['Codebase Understanding', 'Context-aware', 'Enterprise'], 84),
('Amazon CodeWhisperer', 'ML-powered coding companion from AWS with security scanning', 'https://aws.amazon.com/codewhisperer', 'code-editors', ARRAY['AWS', 'Security', 'ML-powered', 'Enterprise'], 82),
('Windsurf Editor', 'AI-native IDE with deep codebase understanding and autonomous editing', 'https://codeium.com/windsurf', 'code-editors', ARRAY['AI-native', 'Autonomous', 'IDE'], 80),
('JetBrains AI Assistant', 'Integrated AI coding help across all JetBrains IDEs', 'https://jetbrains.com/ai', 'code-editors', ARRAY['JetBrains', 'IDE Integration', 'Professional'], 78),
('Continue', 'Open-source AI code assistant for VS Code and JetBrains', 'https://continue.dev', 'code-editors', ARRAY['Open Source', 'VS Code', 'JetBrains'], 76),
('Aider', 'AI pair programming in your terminal with git integration', 'https://aider.chat', 'code-editors', ARRAY['Terminal', 'Git Integration', 'Pair Programming'], 74);

-- Image Generation Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('DALL-E 3', 'OpenAI''s latest image generation model with enhanced prompt following', 'https://openai.com/dall-e-3', 'image-generation', ARRAY['OpenAI', 'Text-to-Image', 'High Quality'], 96),
('Adobe Firefly', 'Creative generative AI integrated into Adobe Creative Suite', 'https://firefly.adobe.com', 'image-generation', ARRAY['Adobe', 'Creative Suite', 'Professional'], 94),
('Leonardo AI', 'Production-quality visual assets with consistent character generation', 'https://leonardo.ai', 'image-generation', ARRAY['Production Quality', 'Character Design', 'Assets'], 92),
('Flux.1', 'State-of-the-art text-to-image model with photorealistic outputs', 'https://flux.ai', 'image-generation', ARRAY['Photorealistic', 'State-of-the-art', 'High Resolution'], 90),
('Playground AI', 'User-friendly AI art generator with multiple models and styles', 'https://playgroundai.com', 'image-generation', ARRAY['User-friendly', 'Multiple Models', 'Styles'], 88),
('Artbreeder', 'Collaborative AI art creation through image breeding and mixing', 'https://artbreeder.com', 'image-generation', ARRAY['Collaborative', 'Image Mixing', 'Community'], 86),
('NightCafe', 'AI art generator with community features and multiple algorithms', 'https://nightcafe.studio', 'image-generation', ARRAY['Community', 'Multiple Algorithms', 'Art Styles'], 84),
('DreamStudio', 'Official interface for Stable Diffusion with advanced controls', 'https://dreamstudio.ai', 'image-generation', ARRAY['Stable Diffusion', 'Advanced Controls', 'Official'], 82),
('Blue Willow', 'Free AI image generator accessible through Discord', 'https://bluewillow.ai', 'image-generation', ARRAY['Free', 'Discord', 'Accessible'], 80),
('Craiyon', 'Formerly DALL-E mini, free and accessible AI image generation', 'https://craiyon.com', 'image-generation', ARRAY['Free', 'Accessible', 'Simple'], 78);

-- Presentations Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('Gamma', 'Create beautiful presentations and documents with AI assistance', 'https://gamma.app', 'presentations', ARRAY['Beautiful Design', 'AI Content', 'Modern'], 94),
('Tome', 'AI-powered storytelling format that combines presentations with interactive content', 'https://tome.app', 'presentations', ARRAY['Storytelling', 'Interactive', 'AI-powered'], 92),
('Beautiful.AI', 'Presentation software with AI-driven design suggestions', 'https://beautiful.ai', 'presentations', ARRAY['Design AI', 'Professional', 'Templates'], 90),
('SlidesAI', 'Google Slides add-on that creates presentations from text', 'https://slidesai.io', 'presentations', ARRAY['Google Slides', 'Text-to-Slides', 'Add-on'], 88),
('Pitch Avatar', 'AI-generated presentation videos with virtual presenters', 'https://pitchavatar.com', 'presentations', ARRAY['Video Presentations', 'Virtual Presenters', 'AI Avatars'], 86),
('Presentations.AI', 'ChatGPT-powered presentation creation with professional templates', 'https://presentations.ai', 'presentations', ARRAY['ChatGPT', 'Professional Templates', 'AI Creation'], 84),
('Slidebean', 'AI presentation maker with automatic design optimization', 'https://slidebean.com', 'presentations', ARRAY['Automatic Design', 'Optimization', 'Business'], 82),
('Decktopus', 'AI presentation builder with smart templates and content suggestions', 'https://decktopus.com', 'presentations', ARRAY['Smart Templates', 'Content Suggestions', 'Quick Creation'], 80),
('Simplified AI', 'All-in-one design platform with AI presentation tools', 'https://simplified.com', 'presentations', ARRAY['All-in-one', 'Design Platform', 'AI Tools'], 78),
('MotionIt AI', 'Create slide decks instantly from keywords or documents', 'https://motionit.ai', 'presentations', ARRAY['Instant Creation', 'Keywords', 'Document Input'], 76);

-- Writing Assistants Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('Writesonic', 'AI writing assistant for articles, ads, and marketing content', 'https://writesonic.com', 'writing-assistants', ARRAY['Articles', 'Marketing', 'Ads', 'Content Creation'], 92),
('Rytr', 'AI writing assistant for emails, blogs, and creative content', 'https://rytr.me', 'writing-assistants', ARRAY['Emails', 'Blogs', 'Creative Writing', 'Affordable'], 90),
('QuillBot', 'AI paraphrasing tool with grammar checker and summarizer', 'https://quillbot.com', 'writing-assistants', ARRAY['Paraphrasing', 'Grammar', 'Summarizing', 'Academic'], 88),
('Wordtune', 'AI writing companion that understands context and meaning', 'https://wordtune.com', 'writing-assistants', ARRAY['Context Understanding', 'Rewriting', 'Chrome Extension'], 86),
('Hemingway Editor', 'Writing app that highlights complex sentences and common errors', 'https://hemingwayapp.com', 'writing-assistants', ARRAY['Readability', 'Simplicity', 'Editing', 'Clear Writing'], 84),
('Sudowrite', 'AI writing partner for creative fiction and storytelling', 'https://sudowrite.com', 'writing-assistants', ARRAY['Creative Fiction', 'Storytelling', 'Novel Writing'], 82),
('LongShot AI', 'AI content assistant with fact-checking and research capabilities', 'https://longshot.ai', 'writing-assistants', ARRAY['Fact-checking', 'Research', 'Long-form Content'], 80),
('Lex', 'AI-powered writing environment designed for authors', 'https://lex.page', 'writing-assistants', ARRAY['Authors', 'Writing Environment', 'Creative'], 78),
('Frase', 'AI content optimization tool for SEO-driven writing', 'https://frase.io', 'writing-assistants', ARRAY['SEO', 'Content Optimization', 'Research', 'SERP Analysis'], 76),
('Anyword', 'AI copywriting platform with performance prediction', 'https://anyword.com', 'writing-assistants', ARRAY['Copywriting', 'Performance Prediction', 'Marketing'], 74);

-- Video Creation Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('Runway ML', 'AI-powered video editing and generation suite for creators', 'https://runwayml.com', 'video-creation', ARRAY['Video Editing', 'AI Generation', 'Creative Suite'], 96),
('Synthesia', 'Create AI videos with virtual presenters in multiple languages', 'https://synthesia.io', 'video-creation', ARRAY['AI Avatars', 'Multiple Languages', 'Business Videos'], 94),
('Pika Labs', 'Text-to-video AI platform for creative video generation', 'https://pika.art', 'video-creation', ARRAY['Text-to-Video', 'Creative', 'AI Generation'], 92),
('Descript', 'All-in-one audio and video editor with AI transcription and voice cloning', 'https://descript.com', 'video-creation', ARRAY['Audio Editing', 'Transcription', 'Voice Cloning'], 90),
('Luma Dream Machine', 'High-quality text-to-video generation with realistic motion', 'https://lumalabs.ai', 'video-creation', ARRAY['High Quality', 'Realistic Motion', 'Text-to-Video'], 88),
('HeyGen', 'AI video generator with customizable avatars and voices', 'https://heygen.com', 'video-creation', ARRAY['Custom Avatars', 'Voice Synthesis', 'Business'], 86),
('InVideo AI', 'AI video creation platform with templates and stock footage', 'https://invideo.io', 'video-creation', ARRAY['Templates', 'Stock Footage', 'Social Media'], 84),
('Pictory', 'Turn scripts and articles into engaging videos automatically', 'https://pictory.ai', 'video-creation', ARRAY['Script-to-Video', 'Article-to-Video', 'Automatic'], 82),
('Fliki', 'Text-to-video creation with realistic AI voices and visuals', 'https://fliki.ai', 'video-creation', ARRAY['Text-to-Video', 'AI Voices', 'Content Creation'], 80),
('Steve AI', 'AI video maker for animations, live videos, and social content', 'https://steve.ai', 'video-creation', ARRAY['Animations', 'Live Videos', 'Social Content'], 78);

-- Music Generation Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('Suno AI', 'Create complete songs with vocals from simple text prompts', 'https://suno.ai', 'music-generation', ARRAY['Text-to-Song', 'Vocals', 'Complete Songs'], 96),
('Udio', 'AI music generation platform for high-quality tracks', 'https://udio.com', 'music-generation', ARRAY['High Quality', 'Music Generation', 'Professional'], 94),
('Mubert', 'AI-powered royalty-free music generation for content creators', 'https://mubert.com', 'music-generation', ARRAY['Royalty-free', 'Content Creation', 'Background Music'], 92),
('AIVA', 'AI composer for classical, cinematic, and contemporary music', 'https://aiva.ai', 'music-generation', ARRAY['Classical', 'Cinematic', 'AI Composer'], 90),
('Boomy', 'Create and release original music with AI assistance', 'https://boomy.com', 'music-generation', ARRAY['Original Music', 'Music Release', 'User-friendly'], 88),
('Soundraw', 'AI music generator with customizable mood and genre options', 'https://soundraw.io', 'music-generation', ARRAY['Customizable', 'Mood Selection', 'Genre Variety'], 86),
('Amper Music', 'AI music composition for video content and media production', 'https://ampermusic.com', 'music-generation', ARRAY['Video Content', 'Media Production', 'Composition'], 84),
('LALAL.AI', 'AI-powered vocal and instrumental track separation', 'https://lalal.ai', 'music-generation', ARRAY['Vocal Separation', 'Instrumental', 'Audio Processing'], 82),
('Endel', 'AI-generated adaptive music for focus, relaxation, and sleep', 'https://endel.io', 'music-generation', ARRAY['Adaptive Music', 'Focus', 'Relaxation', 'Sleep'], 80),
('Beatoven.ai', 'Create custom music for videos and podcasts', 'https://beatoven.ai', 'music-generation', ARRAY['Custom Music', 'Videos', 'Podcasts', 'Mood-based'], 78);

-- Voice & Speech Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('ElevenLabs', 'Realistic AI voice generation and cloning technology', 'https://elevenlabs.io', 'voice-speech', ARRAY['Voice Cloning', 'Realistic', 'Multiple Languages'], 98),
('Murf AI', 'Professional AI voiceovers for presentations and videos', 'https://murf.ai', 'voice-speech', ARRAY['Professional Voiceovers', 'Presentations', 'Multiple Voices'], 96),
('Speechify', 'Text-to-speech AI with natural-sounding voices', 'https://speechify.com', 'voice-speech', ARRAY['Text-to-Speech', 'Natural Voices', 'Reading Assistant'], 94),
('Resemble AI', 'Custom AI voice generation for brands and developers', 'https://resemble.ai', 'voice-speech', ARRAY['Custom Voices', 'Brand Voices', 'Developer API'], 92),
('Play.ht', 'AI voice generator with ultra-realistic speech synthesis', 'https://play.ht', 'voice-speech', ARRAY['Ultra-realistic', 'Speech Synthesis', 'Voice Cloning'], 90),
('WellSaid Labs', 'Enterprise AI voice platform for professional content', 'https://wellsaidlabs.com', 'voice-speech', ARRAY['Enterprise', 'Professional Content', 'High Quality'], 88),
('Otter.ai', 'AI meeting assistant with transcription and summaries', 'https://otter.ai', 'voice-speech', ARRAY['Meeting Assistant', 'Transcription', 'Summaries'], 86),
('Whisper', 'OpenAI''s speech recognition system with high accuracy', 'https://openai.com/research/whisper', 'voice-speech', ARRAY['Speech Recognition', 'OpenAI', 'High Accuracy'], 84),
('Clipchamp Voice', 'Microsoft''s AI voice generation for video content', 'https://clipchamp.com', 'voice-speech', ARRAY['Microsoft', 'Video Content', 'Voice Generation'], 82),
('Replica Studios', 'AI voice actors for games, films, and interactive media', 'https://replicastudios.com', 'voice-speech', ARRAY['Voice Acting', 'Games', 'Films', 'Interactive Media'], 80);

-- Data Analysis Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('Julius AI', 'Chat with your data and get instant insights through natural language', 'https://julius.ai', 'data-analysis', ARRAY['Natural Language', 'Data Chat', 'Instant Insights'], 94),
('Tableau Einstein', 'AI-powered analytics integrated into Tableau platform', 'https://tableau.com', 'data-analysis', ARRAY['Tableau', 'Business Intelligence', 'Predictive Analytics'], 92),
('Rows AI', 'Spreadsheet with built-in AI for data analysis and automation', 'https://rows.com', 'data-analysis', ARRAY['Spreadsheet', 'Data Analysis', 'Automation'], 90),
('Polymer', 'AI-powered business intelligence without SQL knowledge required', 'https://polymer.search', 'data-analysis', ARRAY['No-code', 'Business Intelligence', 'Visual Analytics'], 88),
('PandasAI', 'Conversational AI for data analysis with pandas integration', 'https://pandas-ai.com', 'data-analysis', ARRAY['Pandas', 'Python', 'Conversational AI', 'Data Science'], 86),
('Dataiku', 'Enterprise AI platform for data science and machine learning', 'https://dataiku.com', 'data-analysis', ARRAY['Enterprise', 'Data Science', 'Machine Learning', 'Platform'], 84),
('H2O.ai', 'Open-source machine learning platform for data analysis', 'https://h2o.ai', 'data-analysis', ARRAY['Open Source', 'Machine Learning', 'AutoML'], 82),
('Alteryx', 'Self-service data analytics with AI and machine learning', 'https://alteryx.com', 'data-analysis', ARRAY['Self-service', 'Data Preparation', 'Analytics'], 80),
('ChartGPT', 'Create charts and visualizations from natural language descriptions', 'https://chartgpt.io', 'data-analysis', ARRAY['Data Visualization', 'Natural Language', 'Charts'], 78),
('Seek AI', 'Natural language interface for database queries and analytics', 'https://seek.ai', 'data-analysis', ARRAY['Natural Language', 'Database Queries', 'SQL Generation'], 76);

-- Chatbots Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('Character.AI', 'Chat with AI characters based on fictional and historical figures', 'https://character.ai', 'chatbots', ARRAY['Character Chat', 'Role-playing', 'Entertainment'], 96),
('Poe', 'Access multiple AI models through one conversational interface', 'https://poe.com', 'chatbots', ARRAY['Multiple Models', 'Unified Interface', 'AI Access'], 94),
('Chatfuel', 'No-code chatbot builder for Facebook Messenger and websites', 'https://chatfuel.com', 'chatbots', ARRAY['No-code', 'Facebook Messenger', 'Website Integration'], 92),
('ManyChat', 'Visual chatbot builder for marketing and customer service', 'https://manychat.com', 'chatbots', ARRAY['Visual Builder', 'Marketing', 'Customer Service'], 90),
('Landbot', 'Conversational chatbot builder with visual flow design', 'https://landbot.io', 'chatbots', ARRAY['Visual Flow', 'Conversational Design', 'Lead Generation'], 88),
('Botpress', 'Open-source conversational AI platform for developers', 'https://botpress.com', 'chatbots', ARRAY['Open Source', 'Developer-friendly', 'Conversational AI'], 86),
('Rasa', 'Open-source machine learning framework for conversational AI', 'https://rasa.com', 'chatbots', ARRAY['Open Source', 'Machine Learning', 'Framework'], 84),
('Intercom Fin', 'AI-powered customer service chatbot with GPT integration', 'https://intercom.com/fin', 'chatbots', ARRAY['Customer Service', 'GPT Integration', 'Business'], 82),
('Drift', 'Conversational marketing platform with AI-powered chatbots', 'https://drift.com', 'chatbots', ARRAY['Conversational Marketing', 'Sales', 'Lead Qualification'], 80),
('Voiceflow', 'Design and build voice and chat assistants collaboratively', 'https://voiceflow.com', 'chatbots', ARRAY['Voice Assistants', 'Collaborative Design', 'Multi-platform'], 78);

-- Search & Research Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('Perplexity', 'AI-powered search engine with conversational interface and citations', 'https://perplexity.ai', 'search-research', ARRAY['AI Search', 'Citations', 'Conversational'], 98),
('You.com', 'AI search engine with customizable results and privacy focus', 'https://you.com', 'search-research', ARRAY['Customizable', 'Privacy', 'AI Search'], 96),
('Bing Chat', 'Microsoft''s AI-powered search with GPT integration', 'https://bing.com/chat', 'search-research', ARRAY['Microsoft', 'GPT Integration', 'Web Search'], 94),
('Consensus', 'AI-powered search engine for scientific research papers', 'https://consensus.app', 'search-research', ARRAY['Scientific Research', 'Academic Papers', 'Evidence-based'], 92),
('Elicit', 'AI research assistant for academic literature review', 'https://elicit.org', 'search-research', ARRAY['Academic Research', 'Literature Review', 'Scientific'], 90),
('Semantic Scholar', 'AI-powered search and discovery of scientific literature', 'https://semanticscholar.org', 'search-research', ARRAY['Scientific Literature', 'Academic Search', 'Research'], 88),
('ResearchRabbit', 'AI-powered research discovery platform for academics', 'https://researchrabbit.ai', 'search-research', ARRAY['Research Discovery', 'Academic', 'Paper Recommendations'], 86),
('scite', 'Citation analysis platform that shows how papers are cited', 'https://scite.ai', 'search-research', ARRAY['Citation Analysis', 'Academic', 'Research Validation'], 84),
('Genei', 'AI research tool for summarizing and organizing information', 'https://genei.io', 'search-research', ARRAY['Research Tool', 'Summarization', 'Organization'], 82),
('Scholarcy', 'AI tool for summarizing research papers and articles', 'https://scholarcy.com', 'search-research', ARRAY['Paper Summarization', 'Research', 'Academic'], 80);

-- Productivity Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('Motion', 'AI-powered calendar and task management for optimal scheduling', 'https://motion.app', 'productivity', ARRAY['Calendar', 'Task Management', 'Scheduling'], 96),
('Reclaim.ai', 'Smart calendar assistant that blocks time for your priorities', 'https://reclaim.ai', 'productivity', ARRAY['Calendar Assistant', 'Time Blocking', 'Priority Management'], 94),
('Clockwise', 'AI-powered focus time optimizer and meeting scheduler', 'https://clockwise.com', 'productivity', ARRAY['Focus Time', 'Meeting Optimization', 'Productivity'], 92),
('Superhuman', 'AI-powered email client for blazingly fast email management', 'https://superhuman.com', 'productivity', ARRAY['Email Management', 'Speed', 'AI Assistance'], 90),
('Magical', 'AI-powered text expansion and automation for repetitive tasks', 'https://magical.so', 'productivity', ARRAY['Text Expansion', 'Automation', 'Repetitive Tasks'], 88),
('Mem', 'AI-powered note-taking that organizes itself automatically', 'https://mem.ai', 'productivity', ARRAY['Note-taking', 'Auto-organization', 'Knowledge Management'], 86),
('Timely', 'AI time tracking that automatically logs your work hours', 'https://timelyapp.com', 'productivity', ARRAY['Time Tracking', 'Automatic Logging', 'Productivity Analytics'], 84),
('Zapier', 'Workflow automation platform with AI-powered integrations', 'https://zapier.com', 'productivity', ARRAY['Workflow Automation', 'Integrations', 'No-code'], 82),
('Krisp', 'AI-powered noise cancellation for clear online meetings', 'https://krisp.ai', 'productivity', ARRAY['Noise Cancellation', 'Meeting Quality', 'Audio Enhancement'], 80),
('Todoist', 'AI-powered task management with natural language processing', 'https://todoist.com', 'productivity', ARRAY['Task Management', 'Natural Language', 'Organization'], 78);

-- Cybersecurity Category
INSERT INTO public.ai_tools (name, description, url, category, tags, popularity) VALUES
('Darktrace', 'AI-powered cyber defense platform for threat detection and response', 'https://darktrace.com', 'cybersecurity', ARRAY['Threat Detection', 'Cyber Defense', 'Enterprise Security'], 96),
('CrowdStrike Falcon', 'AI-native endpoint protection with threat intelligence', 'https://crowdstrike.com', 'cybersecurity', ARRAY['Endpoint Protection', 'Threat Intelligence', 'Cloud Security'], 94),
('Cylance', 'AI-driven endpoint security and threat prevention', 'https://cylance.com', 'cybersecurity', ARRAY['Endpoint Security', 'Malware Prevention', 'AI-driven'], 92),
('Vectra AI', 'AI-powered network detection and response platform', 'https://vectra.ai', 'cybersecurity', ARRAY['Network Security', 'Detection', 'Response', 'Enterprise'], 90),
('SentinelOne', 'Autonomous AI security platform for endpoint protection', 'https://sentinelone.com', 'cybersecurity', ARRAY['Autonomous Security', 'Endpoint Protection', 'AI Platform'], 88),
('Deep Instinct', 'Deep learning cybersecurity platform for threat prevention', 'https://deepinstinct.com', 'cybersecurity', ARRAY['Deep Learning', 'Threat Prevention', 'Zero-day Protection'], 86),
('Abnormal Security', 'AI-powered email security platform against advanced attacks', 'https://abnormalsecurity.com', 'cybersecurity', ARRAY['Email Security', 'Advanced Threats', 'Cloud Email'], 84),
('Recorded Future', 'AI-powered threat intelligence platform for security teams', 'https://recordedfuture.com', 'cybersecurity', ARRAY['Threat Intelligence', 'Security Analytics', 'Risk Assessment'], 82),
('Fortress IQ', 'AI-powered security orchestration and process intelligence', 'https://fortress.ai', 'cybersecurity', ARRAY['Security Orchestration', 'Process Intelligence', 'Automation'], 80),
('Tessian', 'AI email security that learns from human behavior patterns', 'https://tessian.com', 'cybersecurity', ARRAY['Email Security', 'Human Behavior', 'Data Loss Prevention'], 78);
