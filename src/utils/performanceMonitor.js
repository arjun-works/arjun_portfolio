// Performance monitoring and Core Web Vitals tracking
import { onCLS, onINP, onFCP, onLCP, onTTFB } from 'web-vitals';
import { trackEvent } from './analytics';

class PerformanceMonitor {
  constructor() {
    this.metrics = {};
    this.observers = new Set();
    this.isInitialized = false;
  }

  init() {
    if (this.isInitialized || typeof window === 'undefined') {
      return;
    }

    this.isInitialized = true;
    this.initWebVitals();
    this.initPerformanceObserver();
    this.initNavigationTiming();
    this.initMemoryMonitoring();
    
    // Track initial page load
    this.trackPageLoad();
  }

  initWebVitals() {
    // Cumulative Layout Shift
    onCLS((metric) => {
      this.recordMetric('CLS', metric);
      this.sendToAnalytics('CLS', metric.value, metric.rating);
    });

    // Interaction to Next Paint (replaces FID)
    onINP((metric) => {
      this.recordMetric('INP', metric);
      this.sendToAnalytics('INP', metric.value, metric.rating);
    });

    // First Contentful Paint
    onFCP((metric) => {
      this.recordMetric('FCP', metric);
      this.sendToAnalytics('FCP', metric.value, metric.rating);
    });

    // Largest Contentful Paint
    onLCP((metric) => {
      this.recordMetric('LCP', metric);
      this.sendToAnalytics('LCP', metric.value, metric.rating);
    });

    // Time to First Byte
    onTTFB((metric) => {
      this.recordMetric('TTFB', metric);
      this.sendToAnalytics('TTFB', metric.value, metric.rating);
    });
  }

  initPerformanceObserver() {
    if (!('PerformanceObserver' in window)) {
      return;
    }

    // Long Tasks Observer
    try {
      const longTaskObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          this.recordLongTask(entry);
        }
      });
      longTaskObserver.observe({ entryTypes: ['longtask'] });
      this.observers.add(longTaskObserver);
    } catch (error) {
      console.warn('Long Task Observer not supported:', error);
    }

    // Layout Shift Observer
    try {
      const layoutShiftObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            this.recordLayoutShift(entry);
          }
        }
      });
      layoutShiftObserver.observe({ entryTypes: ['layout-shift'] });
      this.observers.add(layoutShiftObserver);
    } catch (error) {
      console.warn('Layout Shift Observer not supported:', error);
    }

    // Element Timing Observer
    try {
      const elementTimingObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          this.recordElementTiming(entry);
        }
      });
      elementTimingObserver.observe({ entryTypes: ['element'] });
      this.observers.add(elementTimingObserver);
    } catch (error) {
      console.warn('Element Timing Observer not supported:', error);
    }
  }

  initNavigationTiming() {
    if ('performance' in window && 'navigation' in performance) {
      const navTiming = performance.getEntriesByType('navigation')[0];
      if (navTiming) {
        this.recordNavigationTiming(navTiming);
      }
    }
  }

  initMemoryMonitoring() {
    if ('memory' in performance) {
      this.recordMemoryUsage();
      
      // Monitor memory usage periodically
      setInterval(() => {
        this.recordMemoryUsage();
      }, 30000); // Every 30 seconds
    }
  }

  recordMetric(name, metric) {
    this.metrics[name] = {
      ...metric,
      timestamp: Date.now()
    };

    // Log to console in development
    if (import.meta.env.DEV) {
      console.log(`📊 ${name}:`, {
        value: metric.value,
        rating: metric.rating,
        delta: metric.delta
      });
    }
  }

  recordLongTask(entry) {
    const taskData = {
      duration: entry.duration,
      startTime: entry.startTime,
      timestamp: Date.now()
    };

    if (!this.metrics.longTasks) {
      this.metrics.longTasks = [];
    }
    this.metrics.longTasks.push(taskData);

    // Track significant long tasks
    if (entry.duration > 100) {
      this.sendToAnalytics('Long Task', entry.duration, 'poor');
    }

    if (import.meta.env.DEV) {
      console.warn(`⚠️ Long Task detected: ${entry.duration}ms`);
    }
  }

  recordLayoutShift(entry) {
    const shiftData = {
      value: entry.value,
      startTime: entry.startTime,
      timestamp: Date.now()
    };

    if (!this.metrics.layoutShifts) {
      this.metrics.layoutShifts = [];
    }
    this.metrics.layoutShifts.push(shiftData);

    if (import.meta.env.DEV && entry.value > 0.1) {
      console.warn(`⚠️ Layout Shift detected: ${entry.value}`);
    }
  }

  recordElementTiming(entry) {
    const elementData = {
      identifier: entry.identifier,
      renderTime: entry.renderTime,
      loadTime: entry.loadTime,
      timestamp: Date.now()
    };

    if (!this.metrics.elementTimings) {
      this.metrics.elementTimings = [];
    }
    this.metrics.elementTimings.push(elementData);
  }

  recordNavigationTiming(navTiming) {
    this.metrics.navigation = {
      dns: navTiming.domainLookupEnd - navTiming.domainLookupStart,
      tcp: navTiming.connectEnd - navTiming.connectStart,
      request: navTiming.responseStart - navTiming.requestStart,
      response: navTiming.responseEnd - navTiming.responseStart,
      domProcessing: navTiming.domContentLoadedEventStart - navTiming.responseEnd,
      total: navTiming.loadEventEnd - navTiming.navigationStart,
      timestamp: Date.now()
    };
  }

  recordMemoryUsage() {
    if ('memory' in performance) {
      this.metrics.memory = {
        used: performance.memory.usedJSHeapSize,
        total: performance.memory.totalJSHeapSize,
        limit: performance.memory.jsHeapSizeLimit,
        timestamp: Date.now()
      };
    }
  }

  trackPageLoad() {
    if ('performance' in window) {
      const loadTime = performance.now();
      this.sendToAnalytics('Page Load Time', loadTime, 
        loadTime < 1000 ? 'good' : loadTime < 2500 ? 'needs-improvement' : 'poor'
      );
    }
  }

  trackUserInteraction(type, target) {
    const timestamp = performance.now();
    
    if (!this.metrics.interactions) {
      this.metrics.interactions = [];
    }
    
    this.metrics.interactions.push({
      type,
      target: target?.tagName || 'unknown',
      timestamp
    });

    // Track interaction to analytics
    trackEvent('User Interaction', {
      interaction_type: type,
      target_element: target?.tagName || 'unknown'
    });
  }

  sendToAnalytics(metricName, value, rating) {
    // Send to Google Analytics
    trackEvent('Core Web Vitals', {
      metric_name: metricName,
      metric_value: Math.round(value),
      metric_rating: rating
    });

    // Send to custom analytics endpoint if needed
    if (import.meta.env.VITE_PERFORMANCE_ENDPOINT) {
      this.sendToCustomEndpoint(metricName, value, rating);
    }
  }

  async sendToCustomEndpoint(metricName, value, rating) {
    try {
      await fetch(import.meta.env.VITE_PERFORMANCE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          metric: metricName,
          value,
          rating,
          url: window.location.href,
          userAgent: navigator.userAgent,
          timestamp: Date.now()
        })
      });
    } catch (error) {
      console.warn('Failed to send performance data to custom endpoint:', error);
    }
  }

  getMetrics() {
    return { ...this.metrics };
  }

  getPerformanceScore() {
    const scores = {};
    
    // Calculate scores based on thresholds
    if (this.metrics.LCP) {
      scores.LCP = this.metrics.LCP.value <= 2500 ? 'good' : 
                  this.metrics.LCP.value <= 4000 ? 'needs-improvement' : 'poor';
    }
    
    if (this.metrics.INP) {
      scores.INP = this.metrics.INP.value <= 200 ? 'good' : 
                  this.metrics.INP.value <= 500 ? 'needs-improvement' : 'poor';
    }
    
    if (this.metrics.CLS) {
      scores.CLS = this.metrics.CLS.value <= 0.1 ? 'good' : 
                  this.metrics.CLS.value <= 0.25 ? 'needs-improvement' : 'poor';
    }

    return scores;
  }

  reset() {
    this.metrics = {};
  }

  destroy() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers.clear();
    this.isInitialized = false;
  }
}

// Create singleton instance
const performanceMonitor = new PerformanceMonitor();

// Export hooks and utilities
export const usePerformanceMonitor = () => {
  return {
    init: () => performanceMonitor.init(),
    getMetrics: () => performanceMonitor.getMetrics(),
    getPerformanceScore: () => performanceMonitor.getPerformanceScore(),
    trackUserInteraction: (type, target) => performanceMonitor.trackUserInteraction(type, target),
    reset: () => performanceMonitor.reset(),
    destroy: () => performanceMonitor.destroy()
  };
};

// Auto-initialize if in browser
if (typeof window !== 'undefined') {
  // Wait for page load
  if (document.readyState === 'complete') {
    performanceMonitor.init();
  } else {
    window.addEventListener('load', () => performanceMonitor.init());
  }
}

export default performanceMonitor;
