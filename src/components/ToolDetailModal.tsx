import React from 'react';
import { motion } from 'framer-motion';
import { X, ExternalLink, Calendar, Tag, ArrowRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AITool } from '@/data/aiToolsData';

interface ToolDetailModalProps {
  tool: AITool | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ToolDetailModal: React.FC<ToolDetailModalProps> = ({ tool, open, onOpenChange }) => {
  if (!tool) return null;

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

  const handleProceed = () => {
    window.open(tool.url, '_blank', 'noopener,noreferrer');
    onOpenChange(false);
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  const handleCopyLink = () => {
    const url = `${window.location.origin}/tool/${tool.id}`;
    navigator.clipboard.writeText(url);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card/95 backdrop-blur-xl border-border text-foreground max-w-2xl mx-auto max-h-[90vh] overflow-y-auto shadow-lg rounded-xl">
        <DialogHeader>
          <div className="flex items-center space-x-4 mb-4">
            <img 
              src={getToolIcon(tool)} 
              alt={`${tool.name} logo`}
              className="w-16 h-16 rounded-xl object-cover bg-background p-1"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(tool.name)}&background=161B22&color=20E3A5&size=64`;
              }}
            />
            <div>
              <DialogTitle className="text-2xl font-bold text-foreground font-display">
                {tool.name}
              </DialogTitle>
              <Badge className="bg-primary/10 text-primary border-primary/20 mt-1">
                {tool.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </Badge>
            </div>
          </div>
        </DialogHeader>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          <div className="bg-card/50 p-4 rounded-lg border border-border shadow-md">
            <h3 className="text-lg font-semibold text-foreground mb-2">About this tool</h3>
            <p className="text-muted-foreground leading-relaxed">
              {tool.description}
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center">
              <Tag className="w-5 h-5 mr-2" />
              Tags & Features
            </h3>
            <div className="flex flex-wrap gap-2">
              {tool.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4 text-sm text-muted-foreground bg-card/50 p-3 rounded-lg border border-border shadow-md">
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-1" />
              Added {new Date(tool.date_added).toLocaleDateString()}
            </div>
            {tool.popularity > 0 && (
              <div>
                Popularity: {tool.popularity}
              </div>
            )}
          </div>

          <div className="bg-card/50 border border-border rounded-lg p-4 shadow-md">
            <p className="text-muted-foreground text-sm text-center">
              You will be redirected to {new URL(tool.url).hostname}
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleCancel}
              variant="outline"
              className="flex-1 bg-card border-border text-foreground hover:bg-accent hover:text-accent-foreground"
            >
              Cancel / Go Back
            </Button>
            <Button
              onClick={handleCopyLink}
              variant="outline"
              className="flex-1 bg-card border-border text-foreground hover:bg-accent hover:text-accent-foreground"
            >
              Copy Link
            </Button>
            <Button
              onClick={handleProceed}
              className="flex-1 bg-primary hover:bg-primary-foreground text-primary-foreground"
            >
              <ArrowRight className="w-4 h-4 mr-2" />
              Proceed to Tool
            </Button>
          </div>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};