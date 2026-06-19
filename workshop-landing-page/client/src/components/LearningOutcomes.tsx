import React from 'react';
import { motion } from 'framer-motion';
import { FaCheckCircle } from 'react-icons/fa';

const outcomes = [
  "Introduction to Artificial Intelligence concepts",
  "Basics of Robotics and Automation",
  "Programming robots using beginner-friendly tools",
  "Problem-solving and logical thinking",
  "Building mini AI and robotics projects",
  "Team collaboration and presentation skills"
];

const LearningOutcomes: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-50 transform skew-x-12 translate-x-32 -z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">What Will They Learn?</h2>
            <p className="text-lg text-slate-600 mb-8">
              Our curriculum is designed by industry experts to be engaging, hands-on, and easy to understand for young minds.
            </p>
            <ul className="space-y-4">
              {outcomes.map((outcome, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <FaCheckCircle className="w-6 h-6 text-brand-500 mr-4 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-800 font-medium">{outcome}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-full min-h-[400px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1000&auto=format&fit=crop" 
              alt="Robot building" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <div className="glass p-6 rounded-2xl">
                <p className="text-white font-semibold text-lg">Hands-on experience with real robotic kits and interactive AI software.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LearningOutcomes;
