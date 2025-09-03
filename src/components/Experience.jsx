import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Building, Clock } from 'lucide-react';

function Experience({ experience }) {
  const formatDate = (dateString) => {
    if (!dateString) return 'Present';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short' 
    });
  };

  // Calculate duration between two dates
  const calculateDuration = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();
    
    const years = end.getFullYear() - start.getFullYear();
    const months = end.getMonth() - start.getMonth() + (years * 12);
    
    if (months < 12) {
      return `${months} month${months !== 1 ? 's' : ''}`;
    } else {
      const totalYears = Math.floor(months / 12);
      const remainingMonths = months % 12;
      
      if (remainingMonths === 0) {
        return `${totalYears} year${totalYears !== 1 ? 's' : ''}`;
      } else {
        return `${totalYears} year${totalYears !== 1 ? 's' : ''} ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
      }
    }
  };

  // Calculate total experience
  const calculateTotalExperience = () => {
    if (!experience || experience.length === 0) return 0;
    
    let totalMonths = 0;
    experience.forEach(job => {
      const start = new Date(job.startDate);
      const end = job.endDate ? new Date(job.endDate) : new Date();
      const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
      totalMonths += months;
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

  // Group experiences by company
  const groupedExperience = () => {
    if (!experience) return [];
    
    const grouped = experience.reduce((acc, job) => {
      const companyKey = job.company;
      if (!acc[companyKey]) {
        acc[companyKey] = [];
      }
      acc[companyKey].push(job);
      return acc;
    }, {});

    // Sort positions within each company by start date (newest first)
    Object.keys(grouped).forEach(company => {
      grouped[company].sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
    });

    // Convert to array and sort companies by latest start date
    return Object.entries(grouped)
      .map(([company, positions]) => ({
        company,
        positions,
        latestStartDate: Math.max(...positions.map(p => new Date(p.startDate).getTime()))
      }))
      .sort((a, b) => b.latestStartDate - a.latestStartDate);
  };

  // Calculate total time at company
  const calculateCompanyDuration = (positions) => {
    const sortedPositions = positions.sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
    const earliestStart = new Date(sortedPositions[0].startDate);
    const latestEnd = positions.find(p => !p.endDate) ? new Date() : 
      new Date(Math.max(...positions.filter(p => p.endDate).map(p => new Date(p.endDate).getTime())));
    
    const years = latestEnd.getFullYear() - earliestStart.getFullYear();
    const months = latestEnd.getMonth() - earliestStart.getMonth() + (years * 12);
    
    if (months < 12) {
      return `${months} month${months !== 1 ? 's' : ''}`;
    } else {
      const totalYears = Math.floor(months / 12);
      const remainingMonths = months % 12;
      
      if (remainingMonths === 0) {
        return `${totalYears} year${totalYears !== 1 ? 's' : ''}`;
      } else {
        return `${totalYears} year${totalYears !== 1 ? 's' : ''} ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container-max section-padding">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Work Experience
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-6">
            My professional journey and the roles that shaped my career
          </p>
          
          {/* Total Experience Badge */}
          <motion.div
            className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-100 dark:bg-blue-900 rounded-full"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <span className="text-blue-800 dark:text-blue-200 font-semibold">
              Total Experience: {calculateTotalExperience()}
            </span>
          </motion.div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 dark:bg-blue-800 transform md:-translate-x-px"></div>

          {groupedExperience().map((companyGroup, groupIndex) => (
            <motion.div
              key={companyGroup.company}
              className={`relative flex items-start mb-16 ${
                groupIndex % 2 === 0 ? 'md:justify-start' : 'md:justify-end'
              }`}
              variants={itemVariants}
            >
              {/* Timeline Dot */}
              <div className="absolute left-4 md:left-1/2 w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full border-4 border-white dark:border-gray-900 transform md:-translate-x-1/2 z-10 shadow-lg"></div>

              {/* Company Card */}
              <motion.div
                className={`w-full md:w-6/12 ml-12 md:ml-0 ${
                  groupIndex % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
                }`}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white dark:bg-gray-700 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300">
                  {/* Company Header */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <Building className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {companyGroup.company}
                        </h3>
                      </div>
                      {companyGroup.positions.some(p => p.current) && (
                        <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 rounded-full text-sm font-medium">
                          Current
                        </span>
                      )}
                    </div>
                    
                    {/* Company Duration */}
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
                      <Clock className="w-4 h-4" />
                      <span>Total at company: {calculateCompanyDuration(companyGroup.positions)}</span>
                    </div>
                  </div>

                  {/* Positions within Company */}
                  <div className="space-y-6">
                    {companyGroup.positions.map((position, posIndex) => (
                      <motion.div
                        key={position.id}
                        className={`${posIndex > 0 ? 'border-t dark:border-gray-600 pt-6' : ''}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: groupIndex * 0.2 + posIndex * 0.1 }}
                      >
                        {/* Position Header */}
                        <div className="mb-4">
                          <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">
                            {position.position}
                          </h4>
                          <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 text-sm text-gray-600 dark:text-gray-300">
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>
                                {formatDate(position.startDate)} - {formatDate(position.endDate)}
                              </span>
                              <span className="text-blue-600 dark:text-blue-400 font-medium">
                                ({calculateDuration(position.startDate, position.endDate)})
                              </span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-4 h-4" />
                              <span>{position.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* Position Description */}
                        <div className="space-y-3">
                          {position.description?.map((item, itemIndex) => (
                            <motion.div
                              key={itemIndex}
                              className="flex items-start space-x-3"
                              initial={{ opacity: 0, x: -20 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: groupIndex * 0.1 + posIndex * 0.05 + itemIndex * 0.02 }}
                            >
                              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                {item}
                              </p>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Work Together?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              I'm always interested in new opportunities and exciting projects. 
              Let's discuss how we can collaborate to bring your ideas to life.
            </p>
            <motion.button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get In Touch
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;
