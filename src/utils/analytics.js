import ReactGA from 'react-ga4';

// Initialize Google Analytics
export const initGA = () => {
  const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;
  
  if (GA_MEASUREMENT_ID) {
    ReactGA.initialize(GA_MEASUREMENT_ID, {
      debug: import.meta.env.NODE_ENV === 'development',
    });
  } else if (import.meta.env.NODE_ENV === 'development') {
    console.log('Google Analytics not configured - GA_MEASUREMENT_ID not found in environment variables');
  }
};

// Track page views
export const trackPageView = (path) => {
  if (import.meta.env.VITE_GA_MEASUREMENT_ID) {
    ReactGA.send({ hitType: 'pageview', page: path });
  }
};

// Track events
export const trackEvent = (eventName, parameters = {}) => {
  if (import.meta.env.VITE_GA_MEASUREMENT_ID) {
    ReactGA.event(eventName, parameters);
  }
};

// Predefined event tracking functions
export const trackContactFormSubmit = () => {
  trackEvent('contact_form_submit', {
    event_category: 'engagement',
    event_label: 'contact_form',
  });
};

export const trackResumeDownload = (format) => {
  trackEvent('resume_download', {
    event_category: 'downloads',
    event_label: `resume_${format}`,
    format: format,
  });
};

export const trackProjectView = (projectName) => {
  trackEvent('project_view', {
    event_category: 'engagement',
    event_label: projectName,
    project_name: projectName,
  });
};

export const trackExternalLink = (url, linkText) => {
  trackEvent('external_link_click', {
    event_category: 'engagement',
    event_label: linkText,
    destination_url: url,
  });
};

export const trackSkillsView = () => {
  trackEvent('skills_section_view', {
    event_category: 'engagement',
    event_label: 'skills_section',
  });
};

export const trackAdminAccess = () => {
  trackEvent('admin_access', {
    event_category: 'admin',
    event_label: 'admin_panel_access',
  });
};

export const trackDarkModeToggle = (mode) => {
  trackEvent('dark_mode_toggle', {
    event_category: 'ui_interaction',
    event_label: `dark_mode_${mode}`,
    mode: mode,
  });
};

export const trackSocialMediaClick = (platform) => {
  trackEvent('social_media_click', {
    event_category: 'engagement',
    event_label: platform,
    platform: platform,
  });
};

// Error tracking
export const trackError = (error, errorInfo) => {
  trackEvent('javascript_error', {
    event_category: 'errors',
    event_label: error.toString(),
    error_message: error.toString(),
    error_stack: error.stack,
    component_stack: errorInfo.componentStack,
  });
};

// Performance tracking
export const trackPerformance = (metricName, value) => {
  trackEvent('performance_metric', {
    event_category: 'performance',
    event_label: metricName,
    metric_name: metricName,
    value: value,
  });
};

export default {
  initGA,
  trackPageView,
  trackEvent,
  trackContactFormSubmit,
  trackResumeDownload,
  trackProjectView,
  trackExternalLink,
  trackSkillsView,
  trackAdminAccess,
  trackDarkModeToggle,
  trackSocialMediaClick,
  trackError,
  trackPerformance,
};
