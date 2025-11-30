import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Star } from 'lucide-react';
import { AITool } from '@/data/aiToolsData';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ToolCardProps {
  tool: AITool;
  onClick: () => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool, onClick }) => {
  const getToolIcon = (tool: AITool) => {
    // If a logo_url is provided in the tool data, use it directly
    if (tool.logo_url) {
      return tool.logo_url;
    }

    // Try to get favicon from the tool's URL
    try {
      const url = new URL(tool.url);
      return `https://www.google.com/s2/favicons?domain=${url.hostname}&sz=64`;
    } catch (e) {
      // Fallback to ui-avatars if URL is invalid or favicon service fails
      return `https://ui-avatars.com/api/?name=${encodeURIComponent(tool.name)}&background=161B22&color=20E3A5&size=64&font-size=0.6`;
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      <Card 
        className="h-full bg-card/50 backdrop-blur-lg border-border hover:bg-card/80 transition-all duration-300 cursor-pointer group overflow-hidden shadow-lg rounded-xl"
        onClick={onClick}
      >
        <CardContent className="p-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <img
                src={getToolIcon(tool)}
                alt={`${tool.name} logo`}
                className="w-12 h-12 rounded-lg object-cover bg-background p-1"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(tool.name)}&background=161B22&color=20E3A5&size=48&font-size=0.6`;
                }}
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors truncate font-display">
                  {tool.name}
                </h3>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0 ml-2" />
              </div>
              
              <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                {tool.description}
              </p>
              
              <div className="flex items-center justify-between">
                <Badge 
                  variant="secondary" 
                  className="bg-primary/10 text-primary border-primary/20 text-xs"
                >
                  {tool.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </Badge>
                
                {tool.popularity > 0 && (
                  <div className="flex items-center space-x-1 text-yellow-400">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-xs">{tool.popularity}</span>
                  </div>
                )}
              </div>
              
              {tool.tags && tool.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-3">
                  {tool.tags.slice(0, 3).map((tag, index) => (
                    <Badge
                      key={index}
                      variant="outline"
                      className="text-xs border-border text-muted-foreground px-2 py-0.5"
                    >
                      {tag}
                    </Badge>
                  ))}
                  {tool.tags.length > 3 && (
                    <Badge
                      variant="outline"
                      className="text-xs border-border text-muted-foreground px-2 py-0.5"
                    >
                      +{tool.tags.length - 3}
                    </Badge>
                  )}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};