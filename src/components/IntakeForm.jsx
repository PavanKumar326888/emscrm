import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveEnquiry } from '../utils/enquiryStorage';

export default function IntakeForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Enquiry Name is required';
    }
    if (!formData.description.trim()) {
      newErrors.description = 'Enquiry Description is required';
    }
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      const result = saveEnquiry(formData);
      if (result) {
        setSubmitted(true);
        setFormData({
          name: '',
          description: '',
          date: new Date().toISOString().split('T')[0],
          notes: '',
        });
        setTimeout(() => {
          setSubmitted(false);
          navigate('/');
        }, 2000);
      } else {
        alert('Error saving enquiry. Please try again.');
      }
    } else {
      setErrors(newErrors);
    }
  };

  const inputBase =
    'py-3 px-3 border rounded text-sm font-[inherit] transition-colors focus:outline-none focus:border-accent focus:ring-[3px] focus:ring-accent/10';

  return (
    <div className="min-h-screen bg-bg-app py-12 px-4">
      <div className="bg-white rounded-lg shadow-md p-10 max-w-[600px] mx-auto">
        <h2 className="text-[28px] text-primary mb-8 text-center font-semibold">
          New Intake Enquiry
        </h2>

        {submitted && (
          <div className="bg-green-100 border border-green-300 text-green-800 py-4 px-4 rounded mb-5 text-center font-medium">
            ✓ Enquiry submitted successfully! Redirecting to dashboard...
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-semibold text-primary text-sm">
              Enquiry Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`${inputBase} border-input-border ${errors.name ? '!border-danger' : ''}`}
              placeholder="Enter enquiry name"
            />
            {errors.name && (
              <span className="text-danger text-xs font-medium">{errors.name}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="description" className="font-semibold text-primary text-sm">
              Enquiry Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className={`${inputBase} border-input-border resize-y min-h-[100px] ${errors.description ? '!border-danger' : ''}`}
              placeholder="Enter detailed description"
              rows="5"
            />
            {errors.description && (
              <span className="text-danger text-xs font-medium">{errors.description}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="date" className="font-semibold text-primary text-sm">
              Date *
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={`${inputBase} border-input-border ${errors.date ? '!border-danger' : ''}`}
            />
            {errors.date && (
              <span className="text-danger text-xs font-medium">{errors.date}</span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="notes" className="font-semibold text-primary text-sm">
              Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              className={`${inputBase} border-input-border resize-y min-h-[100px]`}
              placeholder="Add any additional notes"
              rows="3"
            />
          </div>

          <div className="flex gap-4 justify-center mt-2.5 flex-wrap">
            <button
              type="submit"
              className="py-3 px-8 text-base font-semibold border-none rounded cursor-pointer bg-success text-white hover:bg-[#229954] hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(39,174,96,0.3)] transition-all"
            >
              Submit Enquiry
            </button>
            <button
              type="button"
              className="py-3 px-8 text-base font-semibold border-none rounded cursor-pointer bg-[#95a5a6] text-white hover:bg-text-muted transition-all"
              onClick={() => navigate('/')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
