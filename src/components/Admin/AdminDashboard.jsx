import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Settings, 
  FileText, 
  Briefcase, 
  GraduationCap, 
  Code, 
  LogOut,
  Save,
  Plus,
  Trash2,
  Edit3,
  RotateCcw,
  ChevronUp,
  ChevronDown,
  Copy,
  Calendar
} from 'lucide-react';
import toast from 'react-hot-toast';

function AdminDashboard({ content, updateContent, resetContent, isDarkMode, onLogout }) {
  const [activeTab, setActiveTab] = useState('personal');
  const [editingContent, setEditingContent] = useState(content);
  const [hasChanges, setHasChanges] = useState(false);

  // Sync editingContent when content prop changes
  useEffect(() => {
    if (content && !hasChanges) {
      setEditingContent(content);
    }
  }, [content, hasChanges]);

  const tabs = [
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'projects', label: 'Projects', icon: FileText },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'education', label: 'Education', icon: GraduationCap },
  ];

  const handleInputChange = (section, field, value) => {
    setEditingContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
    setHasChanges(true);
  };

  const handleArrayItemChange = (section, index, field, value) => {
    setEditingContent(prev => {
      const currentArray = prev[section] || [];
      return {
        ...prev,
        [section]: currentArray.map((item, i) => 
          i === index ? { ...item, [field]: value } : item
        )
      };
    });
    setHasChanges(true);
  };

  const handleAddArrayItem = (section, newItem) => {
    setEditingContent(prev => {
      const currentArray = prev[section] || [];
      return {
        ...prev,
        [section]: [...currentArray, { ...newItem, id: Date.now() }]
      };
    });
    setHasChanges(true);
  };

  const handleRemoveArrayItem = (section, index) => {
    setEditingContent(prev => ({
      ...prev,
      [section]: (prev[section] || []).filter((_, i) => i !== index)
    }));
    setHasChanges(true);
  };

  const handleReset = async () => {
    if (confirm('Are you sure you want to reset all content to the original? This will remove all your saved changes.')) {
      try {
        const result = await resetContent();
        if (result.success) {
          setHasChanges(false);
          toast.success('Content reset to original successfully!');
        } else {
          throw new Error(result.error || 'Unknown error occurred');
        }
      } catch (error) {
        console.error('Reset error:', error);
        toast.error('Failed to reset content. Please try again.');
      }
    }
  };

  const handleSave = async () => {
    try {
      console.log('Saving content:', editingContent);
      const result = await updateContent(editingContent);
      
      if (result.success) {
        setHasChanges(false);
        toast.success('Changes saved successfully! They will appear on the main site immediately.');
      } else {
        throw new Error(result.error || 'Unknown error occurred');
      }
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save changes. Please try again.');
    }
  };

  // Reordering functions
  const handleMoveArrayItem = (section, fromIndex, toIndex) => {
    setEditingContent(prev => {
      const currentArray = [...(prev[section] || [])];
      const [movedItem] = currentArray.splice(fromIndex, 1);
      currentArray.splice(toIndex, 0, movedItem);
      
      return {
        ...prev,
        [section]: currentArray
      };
    });
    setHasChanges(true);
  };

  // Date utilities
  const generateMonthYearOptions = () => {
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let year = currentYear; year >= currentYear - 30; year--) {
      years.push(year);
    }
    
    return { months, years };
  };

  const formatDateForInput = (dateString) => {
    if (!dateString) return { month: '', year: '' };
    const [year, month] = dateString.split('-');
    return { 
      month: month ? parseInt(month) : '', 
      year: year ? parseInt(year) : '' 
    };
  };

  const formatDateFromInput = (month, year) => {
    if (!month || !year) return '';
    return `${year}-${String(month).padStart(2, '0')}`;
  };

  // Calculate total experience
  const calculateTotalExperience = () => {
    if (!editingContent?.experience || editingContent.experience.length === 0) return '0 months';
    
    let totalMonths = 0;
    editingContent.experience.forEach(job => {
      const start = new Date(job.startDate + '-01');
      const end = job.endDate ? new Date(job.endDate + '-01') : new Date();
      const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
      totalMonths += Math.max(0, months);
    });
    
    const totalYears = Math.floor(totalMonths / 12);
    const remainingMonths = totalMonths % 12;
    
    if (totalMonths < 12) {
      return `${totalMonths} month${totalMonths !== 1 ? 's' : ''}`;
    } else if (remainingMonths === 0) {
      return `${totalYears} year${totalYears !== 1 ? 's' : ''}`;
    } else {
      return `${totalYears} year${totalYears !== 1 ? 's' : ''} ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
    }
  };

  const renderPersonalInfo = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Personal Information</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Full Name
          </label>
          <input
            type="text"
            value={editingContent?.personal?.name || ''}
            onChange={(e) => handleInputChange('personal', 'name', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Title
          </label>
          <input
            type="text"
            value={editingContent?.personal?.title || ''}
            onChange={(e) => handleInputChange('personal', 'title', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Email
          </label>
          <input
            type="email"
            value={editingContent?.personal?.email || ''}
            onChange={(e) => handleInputChange('personal', 'email', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Phone
          </label>
          <input
            type="text"
            value={editingContent?.personal?.phone || ''}
            onChange={(e) => handleInputChange('personal', 'phone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Location
          </label>
          <input
            type="text"
            value={editingContent?.personal?.location || ''}
            onChange={(e) => handleInputChange('personal', 'location', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Photo URL
          </label>
          <input
            type="text"
            value={editingContent?.personal?.photo || ''}
            onChange={(e) => handleInputChange('personal', 'photo', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Tagline
        </label>
        <input
          type="text"
          value={editingContent?.personal?.tagline || ''}
          onChange={(e) => handleInputChange('personal', 'tagline', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Summary
        </label>
        <textarea
          rows={4}
          value={editingContent?.personal?.summary || ''}
          onChange={(e) => handleInputChange('personal', 'summary', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            LinkedIn URL
          </label>
          <input
            type="text"
            value={editingContent?.personal?.linkedin || ''}
            onChange={(e) => handleInputChange('personal', 'linkedin', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            GitHub URL
          </label>
          <input
            type="text"
            value={editingContent?.personal?.github || ''}
            onChange={(e) => handleInputChange('personal', 'github', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Twitter URL
          </label>
          <input
            type="text"
            value={editingContent?.personal?.twitter || ''}
            onChange={(e) => handleInputChange('personal', 'twitter', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </div>
      </div>
    </div>
  );

  const renderSkills = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Skills</h3>
        <button
          onClick={() => handleAddArrayItem('skills', {
            category: 'New Category',
            technologies: []
          })}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          <Plus size={16} />
          <span>Add Category</span>
        </button>
      </div>

      <div className="space-y-4">
        {editingContent?.skills?.map((skill, index) => (
          <div key={skill.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <input
                type="text"
                value={skill.category}
                onChange={(e) => handleArrayItemChange('skills', index, 'category', e.target.value)}
                className="text-lg font-medium bg-transparent border-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1 text-gray-900 dark:text-white"
              />
              <button
                onClick={() => handleRemoveArrayItem('skills', index)}
                className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Technologies (comma-separated)
              </label>
              <input
                type="text"
                value={skill.technologies?.join(', ') || ''}
                onChange={(e) => handleArrayItemChange('skills', index, 'technologies', e.target.value.split(',').map(t => t.trim()).filter(t => t))}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                placeholder="React, JavaScript, Node.js, etc."
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProjects = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Projects</h3>
        <button
          onClick={() => handleAddArrayItem('projects', {
            title: '',
            description: '',
            technologies: [],
            image: '/api/placeholder/400/250',
            github: '',
            demo: '',
            featured: false
          })}
          className="flex items-center space-x-2 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
        >
          <Plus size={16} />
          <span>Add Project</span>
        </button>
      </div>

      <div className="space-y-6">
        {editingContent?.projects?.map((project, index) => (
          <div key={project.id || index} className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-gray-900 dark:text-white">Project {index + 1}</h4>
              <button
                onClick={() => handleRemoveArrayItem('projects', index)}
                className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-colors duration-200"
              >
                <Trash2 size={16} />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Project Title
                </label>
                <input
                  type="text"
                  value={project.title || ''}
                  onChange={(e) => handleArrayItemChange('projects', index, 'title', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Image URL
                </label>
                <input
                  type="text"
                  value={project.image || ''}
                  onChange={(e) => handleArrayItemChange('projects', index, 'image', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={project.description || ''}
                  onChange={(e) => handleArrayItemChange('projects', index, 'description', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Technologies (comma-separated)
                </label>
                <input
                  type="text"
                  value={project.technologies?.join(', ') || ''}
                  onChange={(e) => handleArrayItemChange('projects', index, 'technologies', e.target.value.split(',').map(t => t.trim()).filter(t => t))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="React, Node.js, MongoDB, etc."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  GitHub URL
                </label>
                <input
                  type="text"
                  value={project.github || ''}
                  onChange={(e) => handleArrayItemChange('projects', index, 'github', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Demo URL
                </label>
                <input
                  type="text"
                  value={project.demo || ''}
                  onChange={(e) => handleArrayItemChange('projects', index, 'demo', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id={`featured-${index}`}
                  checked={project.featured || false}
                  onChange={(e) => handleArrayItemChange('projects', index, 'featured', e.target.checked)}
                  className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor={`featured-${index}`} className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Featured Project
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderExperience = () => {
    const { months, years } = generateMonthYearOptions();
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Work Experience</h3>
            <p className="text-sm text-blue-600 dark:text-blue-400 mt-1">
              Total Experience: {calculateTotalExperience()}
            </p>
          </div>
          <button
            onClick={() => handleAddArrayItem('experience', {
              company: '',
              position: '',
              location: '',
              startDate: '',
              endDate: '',
              current: false,
              description: []
            })}
            className="flex items-center space-x-2 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
          >
            <Plus size={16} />
            <span>Add Experience</span>
          </button>
        </div>

        <div className="space-y-6">
          {editingContent?.experience?.map((exp, index) => {
            const sameCompanyCount = editingContent?.experience?.filter(e => e.company === exp.company).length;
            const companyIndex = editingContent?.experience?.slice(0, index).filter(e => e.company === exp.company).length + 1;
            const startDate = formatDateForInput(exp.startDate);
            const endDate = formatDateForInput(exp.endDate);
            
            return (
              <div key={exp.id || index} className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-md font-medium text-gray-900 dark:text-white">Experience {index + 1}</h4>
                    {sameCompanyCount > 1 && (
                      <p className="text-sm text-blue-600 dark:text-blue-400">
                        Position {companyIndex} at {exp.company || 'this company'}
                      </p>
                    )}
                  </div>
                  <div className="flex space-x-2">
                    {/* Move Up Button */}
                    <button
                      onClick={() => handleMoveArrayItem('experience', index, Math.max(0, index - 1))}
                      disabled={index === 0}
                      className="p-2 text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Move up"
                    >
                      <ChevronUp size={16} />
                    </button>
                    
                    {/* Move Down Button */}
                    <button
                      onClick={() => handleMoveArrayItem('experience', index, Math.min(editingContent.experience.length - 1, index + 1))}
                      disabled={index === editingContent.experience.length - 1}
                      className="p-2 text-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Move down"
                    >
                      <ChevronDown size={16} />
                    </button>
                    
                    {/* Duplicate for Same Company */}
                    <button
                      onClick={() => {
                        const newExp = {
                          ...exp,
                          id: Date.now(),
                          position: '',
                          startDate: '',
                          endDate: exp.startDate || '',
                          current: false,
                          description: []
                        };
                        handleAddArrayItem('experience', newExp);
                      }}
                      className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-lg transition-colors duration-200"
                      title="Add another position at this company"
                    >
                      <Copy size={16} />
                    </button>
                    
                    {/* Delete Button */}
                    <button
                      onClick={() => handleRemoveArrayItem('experience', index)}
                      className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-colors duration-200"
                      title="Delete experience"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    value={exp.company || ''}
                    onChange={(e) => handleArrayItemChange('experience', index, 'company', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Position
                  </label>
                  <input
                    type="text"
                    value={exp.position || ''}
                    onChange={(e) => handleArrayItemChange('experience', index, 'position', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    value={exp.location || ''}
                    onChange={(e) => handleArrayItemChange('experience', index, 'location', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                {/* Start Date Picker */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    Start Date
                  </label>
                  <div className="flex space-x-2">
                    <select
                      value={startDate.month}
                      onChange={(e) => {
                        const newDate = formatDateFromInput(e.target.value, startDate.year);
                        handleArrayItemChange('experience', index, 'startDate', newDate);
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="">Month</option>
                      {months.map((month, monthIndex) => (
                        <option key={month} value={monthIndex + 1}>
                          {month}
                        </option>
                      ))}
                    </select>
                    <select
                      value={startDate.year}
                      onChange={(e) => {
                        const newDate = formatDateFromInput(startDate.month, e.target.value);
                        handleArrayItemChange('experience', index, 'startDate', newDate);
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="">Year</option>
                      {years.map((year) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* End Date Picker */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    End Date
                  </label>
                  <div className="flex space-x-2">
                    <select
                      value={endDate.month}
                      onChange={(e) => {
                        const newDate = formatDateFromInput(e.target.value, endDate.year);
                        handleArrayItemChange('experience', index, 'endDate', newDate);
                      }}
                      disabled={exp.current}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:bg-gray-100 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
                    >
                      <option value="">Month</option>
                      {months.map((month, monthIndex) => (
                        <option key={month} value={monthIndex + 1}>
                          {month}
                        </option>
                      ))}
                    </select>
                    <select
                      value={endDate.year}
                      onChange={(e) => {
                        const newDate = formatDateFromInput(endDate.month, e.target.value);
                        handleArrayItemChange('experience', index, 'endDate', newDate);
                      }}
                      disabled={exp.current}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white disabled:bg-gray-100 dark:disabled:bg-gray-600 disabled:cursor-not-allowed"
                    >
                      <option value="">Year</option>
                      {years.map((year) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Current Position Checkbox */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id={`current-${index}`}
                    checked={exp.current || false}
                    onChange={(e) => {
                      handleArrayItemChange('experience', index, 'current', e.target.checked);
                      if (e.target.checked) {
                        handleArrayItemChange('experience', index, 'endDate', '');
                      }
                    }}
                    className="mr-2 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor={`current-${index}`} className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Current Position
                  </label>
                </div>

                {/* Job Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Job Description (one achievement per line)
                  </label>
                  <textarea
                    rows={4}
                    value={exp.description?.join('\n') || ''}
                    onChange={(e) => handleArrayItemChange('experience', index, 'description', e.target.value.split('\n').filter(line => line.trim()))}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    placeholder="• Led development of microservices architecture&#10;• Mentored team of 5 junior developers&#10;• Implemented CI/CD pipelines"
                  />
                </div>
              </div>
            </div>
          );
        })}
        </div>
      </div>
    );
  };

  const renderEducation = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Education & Certifications</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => handleAddArrayItem('education', {
              institution: '',
              degree: '',
              location: '',
              startDate: '',
              endDate: '',
              gpa: '',
              relevant_courses: []
            })}
            className="flex items-center space-x-2 px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
          >
            <Plus size={16} />
            <span>Add Education</span>
          </button>
          <button
            onClick={() => handleAddArrayItem('certifications', {
              name: '',
              issuer: '',
              date: '',
              credentialId: ''
            })}
            className="flex items-center space-x-2 px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200"
          >
            <Plus size={16} />
            <span>Add Certification</span>
          </button>
        </div>
      </div>

      {/* Education Section */}
      <div className="space-y-4">
        <h4 className="text-md font-medium text-gray-900 dark:text-white">Education</h4>
        {editingContent?.education?.map((edu, index) => (
          <div key={edu.id || index} className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h5 className="text-sm font-medium text-gray-900 dark:text-white">Education {index + 1}</h5>
              <button
                onClick={() => handleRemoveArrayItem('education', index)}
                className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-colors duration-200"
              >
                <Trash2 size={16} />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Institution
                </label>
                <input
                  type="text"
                  value={edu.institution || ''}
                  onChange={(e) => handleArrayItemChange('education', index, 'institution', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Degree
                </label>
                <input
                  type="text"
                  value={edu.degree || ''}
                  onChange={(e) => handleArrayItemChange('education', index, 'degree', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value={edu.location || ''}
                  onChange={(e) => handleArrayItemChange('education', index, 'location', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  GPA (optional)
                </label>
                <input
                  type="text"
                  value={edu.gpa || ''}
                  onChange={(e) => handleArrayItemChange('education', index, 'gpa', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="3.8"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Start Date (YYYY-MM)
                </label>
                <input
                  type="text"
                  value={edu.startDate || ''}
                  onChange={(e) => handleArrayItemChange('education', index, 'startDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="2015-08"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  End Date (YYYY-MM)
                </label>
                <input
                  type="text"
                  value={edu.endDate || ''}
                  onChange={(e) => handleArrayItemChange('education', index, 'endDate', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="2019-05"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Relevant Courses (comma-separated)
                </label>
                <input
                  type="text"
                  value={edu.relevant_courses?.join(', ') || ''}
                  onChange={(e) => handleArrayItemChange('education', index, 'relevant_courses', e.target.value.split(',').map(c => c.trim()).filter(c => c))}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="Data Structures, Algorithms, Web Development, etc."
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications Section */}
      <div className="space-y-4">
        <h4 className="text-md font-medium text-gray-900 dark:text-white">Certifications</h4>
        {editingContent?.certifications?.map((cert, index) => (
          <div key={cert.id || index} className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="flex items-center justify-between mb-4">
              <h5 className="text-sm font-medium text-gray-900 dark:text-white">Certification {index + 1}</h5>
              <button
                onClick={() => handleRemoveArrayItem('certifications', index)}
                className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-colors duration-200"
              >
                <Trash2 size={16} />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Certification Name
                </label>
                <input
                  type="text"
                  value={cert.name || ''}
                  onChange={(e) => handleArrayItemChange('certifications', index, 'name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Issuer
                </label>
                <input
                  type="text"
                  value={cert.issuer || ''}
                  onChange={(e) => handleArrayItemChange('certifications', index, 'issuer', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Date (YYYY-MM)
                </label>
                <input
                  type="text"
                  value={cert.date || ''}
                  onChange={(e) => handleArrayItemChange('certifications', index, 'date', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  placeholder="2023-03"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Credential ID (optional)
                </label>
                <input
                  type="text"
                  value={cert.credentialId || ''}
                  onChange={(e) => handleArrayItemChange('certifications', index, 'credentialId', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'personal':
        return renderPersonalInfo();
      case 'skills':
        return renderSkills();
      case 'projects':
        return renderProjects();
      case 'experience':
        return renderExperience();
      case 'education':
        return renderEducation();
      default:
        return (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              {tabs.find(t => t.id === activeTab)?.label} Editor
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Editor for this section is coming soon...
            </p>
          </div>
        );
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      <div className="bg-white dark:bg-gray-900 min-h-screen">
        {/* Header */}
        <div className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div>
                <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Portfolio Admin
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Manage your portfolio content
                </p>
              </div>
              <div className="flex items-center space-x-4">
                {hasChanges && (
                  <motion.button
                    onClick={handleSave}
                    className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Save size={16} />
                    <span>Save Changes</span>
                  </motion.button>
                )}
                <button
                  onClick={handleReset}
                  className="flex items-center space-x-2 px-3 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200"
                  title="Reset to original content"
                >
                  <RotateCcw size={16} />
                  <span>Reset</span>
                </button>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <nav className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors duration-200 ${
                        activeTab === tab.id
                          ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                {renderContent()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
