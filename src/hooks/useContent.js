import { useState, useEffect } from 'react';

const STORAGE_KEY = 'portfolio_content';

export function useContent() {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchContent = async () => {
    try {
      setLoading(true);
      
      // First, try to load from localStorage
      const savedContent = localStorage.getItem(STORAGE_KEY);
      if (savedContent) {
        try {
          const parsedContent = JSON.parse(savedContent);
          setContent(parsedContent);
          setError(null);
          setLoading(false);
          return;
        } catch (parseError) {
          console.warn('Failed to parse saved content, loading from file:', parseError);
        }
      }
      
      // If no saved content or parsing failed, load from JSON file
      const response = await fetch('/content.json');
      if (!response.ok) {
        throw new Error('Failed to fetch content');
      }
      const data = await response.json();
      setContent(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching content:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateContent = async (newContent) => {
    try {
      // Update local state immediately
      setContent(newContent);
      
      // Save to localStorage for persistence
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newContent));
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      console.log('Content updated and saved to localStorage:', newContent);
      
      return { success: true };
    } catch (err) {
      console.error('Error updating content:', err);
      return { success: false, error: err.message };
    }
  };

  const resetContent = async () => {
    try {
      // Clear localStorage
      localStorage.removeItem(STORAGE_KEY);
      
      // Reload from original JSON file
      await fetchContent();
      
      return { success: true };
    } catch (err) {
      console.error('Error resetting content:', err);
      return { success: false, error: err.message };
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  return {
    content,
    loading,
    error,
    updateContent,
    resetContent,
    refetchContent: fetchContent
  };
}
