import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { submitEnquiry } from '../services/api';
import { FaSpinner, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

type FormData = {
  name: string;
  email: string;
  phone: string;
};

const RegistrationForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setErrorMsg('');
    setSuccess(false);

    try {
      await submitEnquiry(data);
      setSuccess(true);
      reset();
    } catch (err) {
      const error = err as Error;
      setErrorMsg(error.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="register" className="py-20 bg-slate-50 relative">
      <div className="absolute top-0 right-0 w-full h-1/2 bg-gradient-to-b from-brand-600 to-brand-800 -z-0 skew-y-3 transform origin-top-left"></div>
      
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Reserve Your Spot</h2>
            <p className="text-slate-600">Limited seats available for the summer batch.</p>
          </div>

          {success && (
            <div className="mb-6 p-4 bg-green-50 text-green-700 border border-green-200 rounded-xl flex items-center">
              <FaCheckCircle className="w-5 h-5 mr-3 flex-shrink-0" />
              <span>Registration submitted successfully! We will contact you soon.</span>
            </div>
          )}

          {errorMsg && (
            <div className="mb-6 p-4 bg-red-50 text-red-700 border border-red-200 rounded-xl flex items-center">
              <FaExclamationCircle className="w-5 h-5 mr-3 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
              <input
                id="name"
                type="text"
                className={`w-full px-4 py-3 rounded-xl border ${errors.name ? 'border-red-300 focus:ring-red-500' : 'border-slate-300 focus:ring-brand-500'} focus:outline-none focus:ring-2 transition-shadow`}
                placeholder="John Doe"
                {...register('name', { required: 'Full name is required' })}
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
              <input
                id="email"
                type="email"
                className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-300 focus:ring-red-500' : 'border-slate-300 focus:ring-brand-500'} focus:outline-none focus:ring-2 transition-shadow`}
                placeholder="john@example.com"
                {...register('email', { 
                  required: 'Email address is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
              />
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
              <input
                id="phone"
                type="tel"
                className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-red-300 focus:ring-red-500' : 'border-slate-300 focus:ring-brand-500'} focus:outline-none focus:ring-2 transition-shadow`}
                placeholder="1234567890"
                {...register('phone', { 
                  required: 'Phone number is required',
                  minLength: {
                    value: 10,
                    message: 'Phone number must be at least 10 digits'
                  }
                })}
              />
              {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center py-4 px-8 border border-transparent rounded-xl shadow-sm text-lg font-medium text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 disabled:opacity-70 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                  Submitting...
                </>
              ) : (
                'Submit Application'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
