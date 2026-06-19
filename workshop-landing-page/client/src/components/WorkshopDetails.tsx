import React from 'react';
import { motion } from 'framer-motion';
import { FaUserGraduate, FaRegClock, FaLaptopCode, FaTags, FaCalendarAlt } from 'react-icons/fa';

const details = [
  { id: 1, title: 'Age Group', value: '8–14 Years', icon: <FaUserGraduate className="w-8 h-8 text-brand-500" /> },
  { id: 2, title: 'Duration', value: '4 Weeks', icon: <FaRegClock className="w-8 h-8 text-accent-500" /> },
  { id: 3, title: 'Mode', value: 'Online', icon: <FaLaptopCode className="w-8 h-8 text-purple-500" /> },
  { id: 4, title: 'Fee', value: '₹2,999', icon: <FaTags className="w-8 h-8 text-green-500" /> },
  { id: 5, title: 'Start Date', value: '15 July 2026', icon: <FaCalendarAlt className="w-8 h-8 text-rose-500" /> },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.5 }
  }
};

const WorkshopDetails: React.FC = () => {
  return (
    <section id="details" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Workshop at a Glance</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Everything you need to know about the upcoming summer batch.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {details.map((detail) => (
            <motion.div 
              key={detail.id} 
              variants={itemVariants}
              className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100 shadow-sm hover:shadow-xl hover:border-brand-100 transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-md mb-4 group-hover:scale-110 transition-transform duration-300">
                {detail.icon}
              </div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">{detail.title}</h3>
              <p className="text-xl font-bold text-slate-900">{detail.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WorkshopDetails;
