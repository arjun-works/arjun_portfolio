import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, TabStopPosition, TabStopType, BorderStyle } from 'docx';
import { saveAs } from 'file-saver';

// Utility function to create a styled paragraph
const createStyledParagraph = (text, options = {}) => {
  return new Paragraph({
    children: [
      new TextRun({
        text: text,
        bold: options.bold || false,
        size: options.size || 22, // 11pt = 22 half-points
        color: options.color || '000000',
        font: 'Calibri',
      }),
    ],
    alignment: options.alignment || AlignmentType.LEFT,
    spacing: {
      after: options.spacingAfter || 120, // 6pt = 120 twips
      before: options.spacingBefore || 0,
    },
  });
};

// Utility function to create a section header
const createSectionHeader = (text) => {
  return new Paragraph({
    children: [
      new TextRun({
        text: text.toUpperCase(),
        bold: true,
        size: 26, // 13pt
        color: '1f4e79',
        font: 'Calibri',
      }),
    ],
    alignment: AlignmentType.LEFT,
    spacing: {
      after: 120,
      before: 240,
    },
    border: {
      bottom: {
        style: BorderStyle.SINGLE,
        size: 1,
        color: '1f4e79',
      },
    },
  });
};

// Utility function to create bullet points
const createBulletPoint = (text) => {
  return new Paragraph({
    children: [
      new TextRun({
        text: `• ${text}`,
        size: 22,
        font: 'Calibri',
      }),
    ],
    alignment: AlignmentType.LEFT,
    spacing: {
      after: 60,
    },
    indent: {
      left: 360, // 0.25 inch
    },
  });
};

// Generate Word document
export const generateWordResume = async (content) => {
  const { personal, experience, education, skills, projects } = content;

  try {
    const doc = new Document({
      sections: [
        {
          children: [
            // Header with name and contact info
            new Paragraph({
              children: [
                new TextRun({
                  text: personal?.name || 'Your Name',
                  bold: true,
                  size: 36, // 18pt
                  color: '1f4e79',
                  font: 'Calibri',
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: {
                after: 120,
              },
            }),
            
            new Paragraph({
              children: [
                new TextRun({
                  text: personal?.title || 'Professional Title',
                  size: 26, // 13pt
                  color: '666666',
                  font: 'Calibri',
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: {
                after: 240,
              },
            }),

            // Contact Information
            new Paragraph({
              children: [
                new TextRun({
                  text: `${personal?.email || 'email@example.com'} | ${personal?.phone || '+1 (555) 123-4567'} | ${personal?.location || 'City, State'} | ${personal?.website || 'www.portfolio.com'}`,
                  size: 22,
                  font: 'Calibri',
                }),
              ],
              alignment: AlignmentType.CENTER,
              spacing: {
                after: 240,
              },
            }),

            // Professional Summary
            ...(personal?.bio ? [
              createSectionHeader('Professional Summary'),
              createStyledParagraph(personal.bio, { spacingAfter: 240 }),
            ] : []),

            // Experience Section
            ...(experience && experience.length > 0 ? [
              createSectionHeader('Professional Experience'),
              ...experience.flatMap(exp => [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: exp.title || 'Job Title',
                      bold: true,
                      size: 24, // 12pt
                      font: 'Calibri',
                    }),
                    new TextRun({
                      text: ` | ${exp.company || 'Company Name'}`,
                      size: 24,
                      font: 'Calibri',
                    }),
                  ],
                  spacing: {
                    after: 60,
                    before: 120,
                  },
                }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: `${exp.startDate || 'Start Date'} - ${exp.endDate || 'End Date'} | ${exp.location || 'Location'}`,
                      size: 20, // 10pt
                      color: '666666',
                      font: 'Calibri',
                      italics: true,
                    }),
                  ],
                  spacing: {
                    after: 120,
                  },
                }),
                ...(exp.description || []).map(desc => createBulletPoint(desc)),
              ]),
            ] : []),

            // Education Section
            ...(education && education.length > 0 ? [
              createSectionHeader('Education'),
              ...education.flatMap(edu => [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: edu.degree || 'Degree',
                      bold: true,
                      size: 24,
                      font: 'Calibri',
                    }),
                    new TextRun({
                      text: ` | ${edu.institution || 'Institution'}`,
                      size: 24,
                      font: 'Calibri',
                    }),
                  ],
                  spacing: {
                    after: 60,
                    before: 120,
                  },
                }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: `${edu.startDate || 'Start Date'} - ${edu.endDate || 'End Date'} | ${edu.location || 'Location'}`,
                      size: 20,
                      color: '666666',
                      font: 'Calibri',
                      italics: true,
                    }),
                  ],
                  spacing: {
                    after: edu.gpa ? 60 : 120,
                  },
                }),
                ...(edu.gpa ? [
                  createStyledParagraph(`GPA: ${edu.gpa}`, { spacingAfter: 120 }),
                ] : []),
              ]),
            ] : []),

            // Skills Section
            ...(skills && Object.keys(skills).length > 0 ? [
              createSectionHeader('Technical Skills'),
              ...Object.entries(skills).map(([category, skillList]) => 
                createStyledParagraph(
                  `${category}: ${Array.isArray(skillList) ? skillList.join(', ') : skillList}`,
                  { spacingAfter: 120 }
                )
              ),
            ] : []),

            // Projects Section
            ...(projects && projects.length > 0 ? [
              createSectionHeader('Key Projects'),
              ...projects.slice(0, 3).flatMap(project => [ // Limit to top 3 projects for resume
                new Paragraph({
                  children: [
                    new TextRun({
                      text: project.title || 'Project Title',
                      bold: true,
                      size: 24,
                      font: 'Calibri',
                    }),
                  ],
                  spacing: {
                    after: 60,
                    before: 120,
                  },
                }),
                createStyledParagraph(project.description || 'Project description', { spacingAfter: 60 }),
                createStyledParagraph(
                  `Technologies: ${Array.isArray(project.technologies) ? project.technologies.join(', ') : project.technologies || 'Technologies used'}`,
                  { spacingAfter: 120, color: '666666' }
                ),
              ]),
            ] : []),
          ],
        },
      ],
    });

    // Generate and download the document
    const blob = await Packer.toBlob(doc);
    const fileName = `${personal?.name?.replace(/\s+/g, '_') || 'Resume'}_Resume.docx`;
    saveAs(blob, fileName);
    
    return { success: true, fileName };
  } catch (error) {
    console.error('Error generating Word document:', error);
    return { success: false, error: error.message };
  }
};

export default generateWordResume;
