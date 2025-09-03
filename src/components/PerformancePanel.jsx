import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Clock, Eye, Zap, BarChart3, X } from 'lucide-react';
import { usePerformanceMonitor } from '../utils/performanceMonitor';

function PerformancePanel() {
  const [isVisible, setIsVisible] = useState(false);
  const [metrics, setMetrics] = useState({});
  const [scores, setScores] = useState({});
  const { getMetrics, getPerformanceScore } = usePerformanceMonitor();

  useEffect(() => {
    // Only show in development
    if (!import.meta.env.DEV) return;

    // Update metrics every 2 seconds
    const interval = setInterval(() => {
      setMetrics(getMetrics());
      setScores(getPerformanceScore());
    }, 2000);

    return () => clearInterval(interval);
  }, [getMetrics, getPerformanceScore]);

  // Don't render in production
  if (!import.meta.env.DEV) return null;

  const formatValue = (value, unit = 'ms') => {
    if (typeof value === 'number') {
      return `${Math.round(value)}${unit}`;
    }
    return 'N/A';
  };

  const getScoreColor = (rating) => {
    switch (rating) {
      case 'good': return 'text-green-600 dark:text-green-400';
      case 'needs-improvement': return 'text-yellow-600 dark:text-yellow-400';
      case 'poor': return 'text-red-600 dark:text-red-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getScoreIcon = (rating) => {
    switch (rating) {
      case 'good': return '✅';
      case 'needs-improvement': return '⚠️';
      case 'poor': return '❌';
      default: return '⏳';
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        className="fixed bottom-4 right-4 z-50 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg"
        onClick={() => setIsVisible(!isVisible)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Performance Monitor"
      >
        <BarChart3 size={20} />
      </motion.button>

      {/* Performance Panel */}
      <AnimatePresence>
        {isVisible && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsVisible(false)}
            />

            {/* Panel */}
            <motion.div
              className="fixed bottom-4 right-4 w-96 max-h-96 bg-white dark:bg-gray-800 rounded-lg shadow-xl z-50 overflow-y-auto"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.2 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Activity size={20} />
                  Performance Monitor
                </h3>
                <button
                  onClick={() => setIsVisible(false)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Core Web Vitals */}
              <div className="p-4 space-y-3">
                <h4 className="font-medium text-gray-900 dark:text-white">Core Web Vitals</h4>
                
                {/* LCP */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Eye size={16} className="text-purple-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">LCP</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${getScoreColor(scores.LCP)}`}>
                      {formatValue(metrics.LCP?.value)}
                    </span>
                    <span>{getScoreIcon(scores.LCP)}</span>
                  </div>
                </div>

                {/* INP */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap size={16} className="text-yellow-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">INP</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${getScoreColor(scores.INP)}`}>
                      {formatValue(metrics.INP?.value)}
                    </span>
                    <span>{getScoreIcon(scores.INP)}</span>
                  </div>
                </div>

                {/* CLS */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BarChart3 size={16} className="text-green-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">CLS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm font-medium ${getScoreColor(scores.CLS)}`}>
                      {formatValue(metrics.CLS?.value, '')}
                    </span>
                    <span>{getScoreIcon(scores.CLS)}</span>
                  </div>
                </div>

                {/* FCP */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-blue-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">FCP</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {formatValue(metrics.FCP?.value)}
                    </span>
                  </div>
                </div>

                {/* TTFB */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity size={16} className="text-indigo-500" />
                    <span className="text-sm text-gray-600 dark:text-gray-300">TTFB</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      {formatValue(metrics.TTFB?.value)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Memory Usage */}
              {metrics.memory && (
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-3">Memory Usage</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Used</span>
                      <span className="font-medium text-gray-700 dark:text-gray-300">
                        {Math.round(metrics.memory.used / 1024 / 1024)}MB
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-300">Total</span>
                      <span className="font-medium text-gray-700 dark:text-gray-300">
                        {Math.round(metrics.memory.total / 1024 / 1024)}MB
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Long Tasks */}
              {metrics.longTasks && metrics.longTasks.length > 0 && (
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">
                    Long Tasks ({metrics.longTasks.length})
                  </h4>
                  <div className="text-sm text-yellow-600 dark:text-yellow-400">
                    ⚠️ {metrics.longTasks.filter(task => task.duration > 100).length} tasks &gt; 100ms
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                  Development Mode Only • Updates every 2s
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default PerformancePanel;
