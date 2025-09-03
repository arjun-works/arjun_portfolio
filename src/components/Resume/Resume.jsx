import React, { useState } from 'react';
import { Document, Page, Text, View, StyleSheet, PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import { Download, Eye, FileText } from 'lucide-react';
import { generateWordResume } from './WordResume';
import toast from 'react-hot-toast';
import { trackResumeDownload } from '../../utils/analytics';

// Create styles for the PDF
const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 40,
    fontSize: 11,
    lineHeight: 1.4,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 20,
    borderBottom: '2 solid #2563EB',
    paddingBottom: 15,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 5,
  },
  title: {
    fontSize: 14,
    color: '#2563EB',
    marginBottom: 8,
  },
  contactInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  contactText: {
    fontSize: 10,
    color: '#6B7280',
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
    borderBottom: '1 solid #E5E7EB',
    paddingBottom: 3,
  },
  subsection: {
    marginBottom: 10,
  },
  jobTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  company: {
    fontSize: 11,
    color: '#2563EB',
    marginBottom: 2,
  },
  dateLocation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  date: {
    fontSize: 10,
    color: '#6B7280',
  },
  location: {
    fontSize: 10,
    color: '#6B7280',
  },
  bulletPoint: {
    fontSize: 10,
    marginBottom: 2,
    paddingLeft: 10,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  skillCategory: {
    marginBottom: 8,
    width: '48%',
  },
  skillCategoryTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 3,
  },
  skillItem: {
    fontSize: 10,
    color: '#4B5563',
    marginBottom: 1,
  },
  projectTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 2,
  },
  projectDescription: {
    fontSize: 10,
    color: '#4B5563',
    marginBottom: 3,
  },
  technologies: {
    fontSize: 9,
    color: '#6B7280',
    fontStyle: 'italic',
  },
});

// PDF Document Component
const ResumeDocument = ({ content }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'Present';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    });
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>{content?.personal?.name || 'Your Name'}</Text>
          <Text style={styles.title}>{content?.personal?.title || 'Your Title'}</Text>
          <View style={styles.contactInfo}>
            <Text style={styles.contactText}>{content?.personal?.email || 'email@example.com'}</Text>
            <Text style={styles.contactText}>{content?.personal?.phone || '+1 (555) 123-4567'}</Text>
            <Text style={styles.contactText}>{content?.personal?.location || 'Your City, Country'}</Text>
          </View>
          <View style={styles.contactInfo}>
            <Text style={styles.contactText}>{content?.personal?.linkedin || 'linkedin.com/in/yourprofile'}</Text>
            <Text style={styles.contactText}>{content?.personal?.github || 'github.com/yourusername'}</Text>
            <Text style={styles.contactText}>{content?.personal?.website || 'yourwebsite.com'}</Text>
          </View>
        </View>

        {/* Summary */}
        {content?.personal?.summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>PROFESSIONAL SUMMARY</Text>
            <Text style={{ fontSize: 10, color: '#4B5563', lineHeight: 1.4 }}>
              {content.personal.summary}
            </Text>
          </View>
        )}

        {/* Experience */}
        {content?.experience && content.experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>PROFESSIONAL EXPERIENCE</Text>
            {content.experience.map((job) => (
              <View key={job.id} style={styles.subsection}>
                <Text style={styles.jobTitle}>{job.position}</Text>
                <Text style={styles.company}>{job.company}</Text>
                <View style={styles.dateLocation}>
                  <Text style={styles.date}>
                    {formatDate(job.startDate)} - {formatDate(job.endDate)}
                  </Text>
                  <Text style={styles.location}>{job.location}</Text>
                </View>
                {job.description?.map((item, itemIndex) => (
                  <Text key={itemIndex} style={styles.bulletPoint}>
                    • {item}
                  </Text>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {content?.education && content.education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>EDUCATION</Text>
            {content.education.map((edu) => (
              <View key={edu.id} style={styles.subsection}>
                <Text style={styles.jobTitle}>{edu.degree}</Text>
                <Text style={styles.company}>{edu.institution}</Text>
                <View style={styles.dateLocation}>
                  <Text style={styles.date}>
                    {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                  </Text>
                  <Text style={styles.location}>{edu.location}</Text>
                </View>
                {edu.gpa && (
                  <Text style={styles.bulletPoint}>GPA: {edu.gpa}/4.0</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Skills */}
        {content?.skills && content.skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>TECHNICAL SKILLS</Text>
            <View style={styles.skillsContainer}>
              {content.skills.map((skillCategory) => (
                <View key={skillCategory.id} style={styles.skillCategory}>
                  <Text style={styles.skillCategoryTitle}>{skillCategory.category}:</Text>
                  {skillCategory.technologies?.map((tech, techIndex) => (
                    <Text key={techIndex} style={styles.skillItem}>• {tech}</Text>
                  ))}
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Projects */}
        {content?.projects && content.projects.filter(p => p.featured).length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>FEATURED PROJECTS</Text>
            {content.projects.filter(p => p.featured).slice(0, 3).map((project) => (
              <View key={project.id} style={styles.subsection}>
                <Text style={styles.projectTitle}>{project.title}</Text>
                <Text style={styles.projectDescription}>{project.description}</Text>
                <Text style={styles.technologies}>
                  Technologies: {project.technologies?.join(', ')}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Certifications */}
        {content?.certifications && content.certifications.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>CERTIFICATIONS</Text>
            {content.certifications.map((cert) => (
              <View key={cert.id} style={styles.subsection}>
                <Text style={styles.projectTitle}>{cert.name}</Text>
                <Text style={styles.company}>{cert.issuer} - {formatDate(cert.date)}</Text>
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
};

// Main Resume Component
function Resume({ content, isDarkMode }) {
  const [showPDF, setShowPDF] = useState(false);
  const [isGeneratingWord, setIsGeneratingWord] = useState(false);

  const handleWordDownload = async () => {
    setIsGeneratingWord(true);
    
    try {
      const result = await generateWordResume(content);
      
      if (result.success) {
        trackResumeDownload('word'); // Track Word download
        toast.success(`Word document "${result.fileName}" downloaded successfully!`);
      } else {
        toast.error(`Failed to generate Word document: ${result.error}`);
      }
    } catch (error) {
      toast.error('Error generating Word document. Please try again.');
      console.error('Word generation error:', error);
    } finally {
      setIsGeneratingWord(false);
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'dark' : ''}`}>
      <div className="bg-white dark:bg-gray-900 transition-colors duration-300">
        {/* Header */}
        <div className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="container-max section-padding py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Resume Preview
                </h1>
                <p className="text-gray-600 dark:text-gray-300">
                  ATS-friendly resume generated from your portfolio data
                </p>
              </div>
              <div className="flex space-x-4">
                <button
                  onClick={() => setShowPDF(!showPDF)}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
                >
                  <Eye size={16} />
                  <span>{showPDF ? 'Hide PDF' : 'Show PDF'}</span>
                </button>
                
                <PDFDownloadLink
                  document={<ResumeDocument content={content} />}
                  fileName={`${content?.personal?.name?.replace(/\s+/g, '_') || 'resume'}.pdf`}
                  className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-200"
                  onClick={() => trackResumeDownload('pdf')}
                >
                  {({ loading }) => (
                    <>
                      <Download size={16} />
                      <span>{loading ? 'Loading...' : 'Download PDF'}</span>
                    </>
                  )}
                </PDFDownloadLink>

                <button
                  onClick={handleWordDownload}
                  disabled={isGeneratingWord}
                  className="flex items-center space-x-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white rounded-lg transition-colors duration-200"
                >
                  <FileText size={16} />
                  <span>{isGeneratingWord ? 'Generating...' : 'Download Word'}</span>
                </button>
                
                <button
                  onClick={() => window.history.back()}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200"
                >
                  Back to Portfolio
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* PDF Viewer */}
        {showPDF && (
          <div className="h-screen">
            <PDFViewer width="100%" height="100%">
              <ResumeDocument content={content} />
            </PDFViewer>
          </div>
        )}

        {/* HTML Preview */}
        {!showPDF && (
          <div className="container-max section-padding py-8">
            <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
              <div className="p-8 space-y-6">
                {/* Header */}
                <div className="border-b-2 border-blue-600 pb-4">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {content?.personal?.name || 'Your Name'}
                  </h1>
                  <p className="text-lg text-blue-600 mb-3">
                    {content?.personal?.title || 'Your Title'}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600">
                    <span>{content?.personal?.email || 'email@example.com'}</span>
                    <span>{content?.personal?.phone || '+1 (555) 123-4567'}</span>
                    <span>{content?.personal?.location || 'Your City, Country'}</span>
                    <span>{content?.personal?.linkedin || 'linkedin.com/in/yourprofile'}</span>
                    <span>{content?.personal?.github || 'github.com/yourusername'}</span>
                    <span>{content?.personal?.website || 'yourwebsite.com'}</span>
                  </div>
                </div>

                {/* Summary */}
                {content?.personal?.summary && (
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                      PROFESSIONAL SUMMARY
                    </h2>
                    <p className="text-gray-700 leading-relaxed">
                      {content.personal.summary}
                    </p>
                  </div>
                )}

                {/* Experience */}
                {content?.experience && content.experience.length > 0 && (
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                      PROFESSIONAL EXPERIENCE
                    </h2>
                    <div className="space-y-4">
                      {content.experience.map((job) => (
                        <div key={job.id}>
                          <h3 className="font-bold text-gray-900">{job.position}</h3>
                          <p className="text-blue-600 mb-1">{job.company}</p>
                          <div className="flex justify-between text-sm text-gray-600 mb-2">
                            <span>
                              {new Date(job.startDate).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'short' 
                              })} - {job.endDate ? new Date(job.endDate).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'short' 
                              }) : 'Present'}
                            </span>
                            <span>{job.location}</span>
                          </div>
                          <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                            {job.description?.map((item, index) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Education */}
                {content?.education && content.education.length > 0 && (
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                      EDUCATION
                    </h2>
                    <div className="space-y-3">
                      {content.education.map((edu) => (
                        <div key={edu.id}>
                          <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                          <p className="text-blue-600">{edu.institution}</p>
                          <div className="flex justify-between text-sm text-gray-600">
                            <span>
                              {new Date(edu.startDate).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'short' 
                              })} - {new Date(edu.endDate).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'short' 
                              })}
                            </span>
                            <span>{edu.location}</span>
                          </div>
                          {edu.gpa && (
                            <p className="text-sm text-gray-600">GPA: {edu.gpa}/4.0</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills */}
                {content?.skills && content.skills.length > 0 && (
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                      TECHNICAL SKILLS
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {content.skills.map((skillCategory) => (
                        <div key={skillCategory.id}>
                          <h3 className="font-bold text-gray-900 mb-1">
                            {skillCategory.category}:
                          </h3>
                          <ul className="text-sm text-gray-700 space-y-1">
                            {skillCategory.technologies?.map((tech, index) => (
                              <li key={index}>• {tech}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Projects */}
                {content?.projects && content.projects.filter(p => p.featured).length > 0 && (
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-1">
                      FEATURED PROJECTS
                    </h2>
                    <div className="space-y-3">
                      {content.projects.filter(p => p.featured).slice(0, 3).map((project) => (
                        <div key={project.id}>
                          <h3 className="font-bold text-gray-900">{project.title}</h3>
                          <p className="text-sm text-gray-700 mb-1">{project.description}</p>
                          <p className="text-xs text-gray-600 italic">
                            Technologies: {project.technologies?.join(', ')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Resume;
