import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4">AI & Robotics Workshop</h3>
            <p className="text-sm leading-relaxed mb-4">
              Empowering the next generation of innovators with practical, hands-on skills in Artificial Intelligence and Robotics.
            </p>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#details" className="hover:text-brand-400 transition-colors">Workshop Details</a></li>
              <li><a href="#register" className="hover:text-brand-400 transition-colors">Enroll Now</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li>Email: <a href="mailto:hello@workshop.com" className="hover:text-brand-400 transition-colors">hello@workshop.com</a></li>
              <li>Phone: <a href="tel:+1234567890" className="hover:text-brand-400 transition-colors">+91 12345 67890</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} AI & Robotics Workshop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
