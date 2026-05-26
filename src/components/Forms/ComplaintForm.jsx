import { useState } from 'react';
import toast from 'react-hot-toast';
import { useApp } from '../../context/AppContext';
import { COMPLAINT_CATEGORIES } from '../../utils/constants';
import { COMPLAINT_PAGE } from '../../utils/content';
import { validateComplaintForm } from '../../utils/validation';
import { submitComplaint } from '../../services/api';
import Button from '../Common/Button';
import Loader from '../Common/Loader';

const initialState = {
  name: '',
  mobile: '',
  category: '',
  description: '',
  image: null,
};

export default function ComplaintForm() {
  const { l } = useApp();
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submittedId, setSubmittedId] = useState(null);
  const labels = COMPLAINT_PAGE.formLabels;

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateComplaintForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error(l({ en: 'Please fix the errors below', mr: 'खालील त्रुटी दुरुस्त करा' }));
      return;
    }

    setLoading(true);
    try {
      const result = await submitComplaint(form);
      setSubmittedId(result.data?.complaintId);
      toast.success(l({ en: 'Complaint submitted successfully!', mr: 'तक्रार यशस्वीरित्या नोंदवली!' }));
      setForm(initialState);
      setErrors({});
    } catch (err) {
      toast.error(err.message || l({ en: 'Submission failed', mr: 'नोंदणी अयशस्वी' }));
    } finally {
      setLoading(false);
    }
  };

  if (submittedId) {
    return (
      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6 sm:p-8 text-center">
        <div className="text-5xl mb-4">✅</div>
        <h3 className="text-xl font-bold text-primary dark:text-white font-devanagari">
          {l({ en: 'Complaint Registered', mr: 'तक्रार नोंदवली' })}
        </h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400 font-devanagari">
          {l({ en: 'Your complaint ID is', mr: 'आपला तक्रार आयडी' })}:{' '}
          <strong className="text-accent">{submittedId}</strong>
        </p>
        <Button className="mt-6 font-devanagari" onClick={() => setSubmittedId(null)}>
          {l({ en: 'Submit Another', mr: 'आणखी एक नोंदवा' })}
        </Button>
      </div>
    );
  }

  const inputClass = (field) =>
    `w-full px-4 py-2.5 rounded-lg border bg-white dark:bg-gray-800 dark:text-white text-base outline-none focus:ring-2 focus:ring-accent min-h-[44px] font-devanagari ${
      errors[field] ? 'border-red-500' : 'border-gray-200 dark:border-gray-600'
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 font-devanagari">
            {l(labels.name)} *
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className={inputClass('name')}
            placeholder={l({ en: 'Enter your full name', mr: 'पूर्ण नाव प्रविष्ट करा' })}
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 font-devanagari">
            {l(labels.mobile)} *
          </label>
          <input
            type="tel"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            className={inputClass('mobile')}
            placeholder="9876543210"
            maxLength={10}
          />
          {errors.mobile && <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 font-devanagari">
          {l(labels.category)} *
        </label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          className={inputClass('category')}
        >
          <option value="">{l({ en: 'Select category', mr: 'प्रकार निवडा' })}</option>
          {COMPLAINT_CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {l(cat.label)}
            </option>
          ))}
        </select>
        {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 font-devanagari">
          {l(labels.description)} *
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={5}
          className={inputClass('description')}
          placeholder={l({
            en: 'Describe your complaint in detail...',
            mr: 'तक्रारीचे तपशीलवार वर्णन करा...',
          })}
        />
        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 font-devanagari">
          {l(labels.image)} ({l({ en: 'optional', mr: 'ऐच्छिक' })})
        </label>
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
          className="w-full text-sm text-gray-600 dark:text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-accent file:text-primary file:font-semibold font-devanagari"
        />
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={loading}
        className="w-full sm:w-auto justify-center font-devanagari"
      >
        {loading ? (
          <span className="flex items-center gap-2">
            <Loader size="sm" /> {l({ en: 'Submitting...', mr: 'नोंदवत आहे...' })}
          </span>
        ) : (
          l(labels.submit)
        )}
      </Button>
    </form>
  );
}
