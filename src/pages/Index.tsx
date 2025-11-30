import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Code, Image, Presentation, PenTool, Video, Music, Mic, BarChart3, MessageCircle, Zap, Shield, Star, AlertTriangle, RefreshCw, Box, Eye, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { ToolCard } from '@/components/ToolCard';
import { ToolDetailModal } from '@/components/ToolDetailModal';
import { useAITools } from '@/hooks/useAITools';
import { fetchAITools as fetchAIToolsFromOpenRouter } from '@/services/openRouterService';
import { syncAIToolsWithSupabase, fetchAITools } from '@/services/aiToolsService';

import { FeaturedArticle } from '@/components/FeaturedArticle';
import Iridescence from '@/components/Iridescence';

const Index = () => {
  const { tools, loading, error, refetch } = useAITools();
  const [activeTab, setActiveTab] = useState('tools');
  
  const [selectedTool, setSelectedTool] = useState<AITool | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  
  

  

  const groupToolsByCategory = () => {
    return tools.reduce((acc, tool) => {
      const { category } = tool;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(tool);
      return acc;
    }, {} as Record<string, AITool[]>);
  };

  const categoryIcons = {
    'newly-released': Star,
    'popular': Zap,
    'code-editors': Code,
    'image-generation': Image,
    'presentations': Presentation,
    'writing-assistants': PenTool,
    'video-creation': Video,
    'music-generation': Music,
    'voice-speech': Mic,
    'data-analysis': BarChart3,
    'chatbots': MessageCircle,
    'search-research': Search,
    'productivity': Zap,
    'cybersecurity': Shield,
    '3d-generation': Box,
    'ai-detection': Eye,
    'ethical-ai': Heart,
  };

  const categoryNames = {
    'newly-released': 'Newly Released',
    'popular': 'Popular',
    'code-editors': 'Code Editors',
    'image-generation': 'Image Generation',
    'presentations': 'Presentations',
    'writing-assistants': 'Writing Assistants',
    'video-creation': 'Video Creation',
    'music-generation': 'Music Generation',
    'voice-speech': 'Voice & Speech',
    'data-analysis': 'Data Analysis',
    'chatbots': 'Chatbots',
    'search-research': 'Search & Research',
    'productivity': 'Productivity',
    'cybersecurity': 'Cybersecurity',
    '3d-generation': '3D Generation',
    'ai-detection': 'AI Detection',
    'ethical-ai': 'Ethical AI',
  };

  const toggleCategory = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  const getVisibleTools = (tools: AITool[], categoryId: string) => {
    const isExpanded = expandedCategories.has(categoryId);
    const filtered = searchTerm 
      ? tools.filter(tool => 
          tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tool.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
        )
      : tools;
    
    // Show 3 tools initially, then 13 total (3 + 10 more) when expanded
    return isExpanded ? filtered.slice(0, 13) : filtered.slice(0, 3);
  };

  const groupedTools = groupToolsByCategory();
  const filteredCategories = Object.entries(groupedTools).filter(([categoryId, tools]) => {
    if (!searchTerm) return true;
    return tools.some(tool =>
      tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tool.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-primary flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-gray-700 border-t-accent-teal rounded-full mx-auto mb-4"
          />
          <p className="text-white text-lg">Loading AI tools...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-dark-primary flex items-center justify-center">
        <div className="text-white text-center max-w-md mx-auto p-6">
          <AlertTriangle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Error</h2>
          <p className="text-gray-400 mb-6">{error}</p>
          <Button
            onClick={refetch}
            variant="outline"
            className="bg-dark-primary border-gray-700 text-gray-300 hover:bg-dark-secondary hover:text-white px-8 py-2"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  

  

  return (
    <div className="min-h-screen bg-background text-foreground font-sans relative">
      <div className="fixed inset-0 z-0">
        <Iridescence color={[0.1, 0.2, 0.3]} amplitude={0.15} speed={0.8} mouseReact={true} />
      </div>
      {/* Hero Section */}
      <div className="relative z-10 overflow-hidden bg-card/80 backdrop-blur-lg">
        <div className="relative container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <Badge variant="secondary" className="bg-accent-teal/10 text-accent-teal border-accent-teal/20 mb-4 text-base px-4 py-2 rounded-full">
              Newly Released
            </Badge>
            <Badge variant="secondary" className="bg-accent-teal/10 text-accent-teal border-accent-teal/20 mb-4 text-base px-4 py-2 rounded-full">
              Newly Released
            </Badge>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20 mb-4 text-base px-4 py-2 rounded-full">
              Newly Released
            </Badge>
            <h1 className="text-6xl md:text-7xl font-display font-bold text-foreground mb-6">
              AI Tools Directory
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Discover the most powerful AI tools to supercharge your productivity, creativity, and innovation
            </p>
            
            {/* Search Bar */}
            <div className="max-w-md mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search AI tools..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-input border border-border rounded-xl text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {activeTab === 'tools' ? (
        <div className="container mx-auto px-4 py-16">
          {filteredCategories.length === 0 ? (
            <div className="text-center text-foreground py-16">
              <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">No tools found</h3>
              <p className="text-muted-foreground">Try adjusting your search terms or browse all categories</p>
            </div>
          ) : (
            <div className="space-y-16">
              {filteredCategories.map(([categoryId, categoryTools], categoryIndex) => {
                const IconComponent = categoryIcons[categoryId as keyof typeof categoryIcons] || Zap;
                const categoryName = categoryNames[categoryId as keyof typeof categoryNames] || categoryId;
                const visibleTools = getVisibleTools(categoryTools, categoryId);
                const isExpanded = expandedCategories.has(categoryId);
                const hasMoreTools = categoryTools.length > 3;
                const remainingTools = Math.max(0, categoryTools.length - (isExpanded ? 13 : 3));

                return (
                  <motion.div
                    key={categoryId}
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                    className="bg-card/50 backdrop-blur-lg rounded-3xl p-8 border border-border"
                  >
                    <div className="flex items-center mb-8">
                      <div className="p-3 bg-primary/20 rounded-xl mr-4">
                        <IconComponent className="w-8 h-8 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-foreground mb-2 font-display">{categoryName}</h2>
                        <p className="text-muted-foreground">{categoryTools.length} tools available</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                      {visibleTools.map((tool, toolIndex) => (
                        <ToolCard
                          key={tool.id}
                          tool={tool}
                          onClick={() => setSelectedTool(tool)}
                        />
                      ))}
                    </div>

                    {hasMoreTools && (
                      <div className="text-center">
                        <Button
                          onClick={() => toggleCategory(categoryId)}
                          variant="outline"
                          className="bg-card border-border text-foreground hover:bg-accent hover:text-accent-foreground px-8 py-2"
                        >
                          {isExpanded 
                            ? 'View Less' 
                            : `Show More (${Math.min(10, categoryTools.length - 3)} more tools)`
                          }
                          {remainingTools > 0 && isExpanded && (
                            <span className="ml-2">({remainingTools} more available)</span>
                          )}
                        </Button>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        <FeaturedArticle />
      )}

      {/* Modals */}
      
      
      <ToolDetailModal
        tool={selectedTool}
        open={!!selectedTool}
        onOpenChange={(open) => !open && setSelectedTool(null)}
      />
    </div>
  );
};

export default Index;