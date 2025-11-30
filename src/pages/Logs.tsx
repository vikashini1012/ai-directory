import React, { useState, useEffect } from 'react';
import { fetchLogEntries, LogEntry } from '@/services/logService';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { format } from 'date-fns';

const Logs = () => {
  const [logEntries, setLogEntries] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getLogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLogEntries();
      setLogEntries(data);
    } catch (err) {
      setError('Failed to fetch log entries.');
    }
    setLoading(false);
  };

  useEffect(() => {
    getLogs();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-primary flex items-center justify-center">
        <div className="text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-gray-700 border-t-accent-teal rounded-full mx-auto mb-4"
          />
          <p className="text-white text-lg">Loading logs...</p>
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
            onClick={getLogs}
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
    <div className="min-h-screen bg-dark-primary text-gray-300 font-sans p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 font-display">System Logs</h1>
        <Button
          onClick={getLogs}
          variant="outline"
          className="bg-dark-primary border-gray-700 text-gray-300 hover:bg-dark-secondary hover:text-white px-8 py-2 mb-8"
        >
          <RefreshCw className="w-4 h-4 mr-2" />
          Refresh Logs
        </Button>
        <div className="space-y-4">
          {logEntries.length === 0 ? (
            <p className="text-gray-400">No log entries found.</p>
          ) : (
            logEntries.map((entry) => (
              <Card key={entry.id} className="bg-dark-secondary border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white text-lg font-display">{entry.event_type}</CardTitle>
                  <p className="text-gray-500 text-sm">{format(new Date(entry.timestamp), 'PPPppp')}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300">{entry.message}</p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Logs;
