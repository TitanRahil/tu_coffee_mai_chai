import React, { useState } from 'react';

const OrderForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    order: '',
    address: ''
  });
  const [touched, setTouched] = useState({
    name: false,
    mobile: false,
    order: false,
    address: false
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTouched(prev => ({ ...prev, [e.target.name]: true }));
  };

  const isFormValid = 
    formData.name.trim().length > 2 &&
    /^\d{10}$/.test(formData.mobile.trim()) &&
    formData.order.trim().length > 0 &&
    formData.address.trim().length > 10;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) {
      setStatus({ type: 'error', message: 'Please ensure all details are filled correctly (Name > 2 letters, Mobile = 10 digits, Address > 10 chars).' });
      return;
    }
    
    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch('https://notifier-tcmc-754369800088.us-central1.run.app/notify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({ type: 'success', message: 'Order request submitted successfully!' });
        setFormData({ name: '', mobile: '', order: '', address: '' });
        setTouched({ name: false, mobile: false, order: false, address: false });
      } else {
        const errorData = await response.json().catch(() => ({}));
        setStatus({ 
          type: 'error', 
          message: errorData.message || 'Failed to place order. Please try again later.' 
        });
      }
    } catch (error) {
      console.error('Submission error:', error);
      setStatus({ type: 'error', message: 'An error occurred. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/5 border border-white/10 p-8 w-full">
      <h2 className="text-3xl font-display font-black tracking-tighter text-white mb-6 uppercase">Place <span className="text-brand-orange">Order</span></h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-white/90 font-bold uppercase tracking-widest text-sm">Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            value={formData.name}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`bg-black/50 border p-4 text-white focus:outline-none transition-colors ${touched.name && formData.name.trim().length <= 2 ? 'border-red-500 focus:border-red-500' : 'border-white/20 focus:border-brand-orange'}`}
            placeholder="Your Full Name"
            required
          />
          {touched.name && formData.name.trim().length <= 2 && (
            <span className="text-red-500 text-xs font-bold">Name must be longer than 2 characters</span>
          )}
        </div>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="mobile" className="text-white/90 font-bold uppercase tracking-widest text-sm">Mobile</label>
          <input 
            type="tel" 
            id="mobile" 
            name="mobile" 
            value={formData.mobile}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`bg-black/50 border p-4 text-white focus:outline-none transition-colors ${touched.mobile && !/^\d{10}$/.test(formData.mobile.trim()) ? 'border-red-500 focus:border-red-500' : 'border-white/20 focus:border-brand-orange'}`}
            placeholder="Your Phone Number"
            required
          />
          {touched.mobile && !/^\d{10}$/.test(formData.mobile.trim()) && (
            <span className="text-red-500 text-xs font-bold">Mobile number must be exactly 10 digits</span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="order" className="text-white/90 font-bold uppercase tracking-widest text-sm">Order Details</label>
          <textarea 
            id="order" 
            name="order" 
            value={formData.order}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`bg-black/50 border p-4 text-white focus:outline-none transition-colors min-h-[120px] ${touched.order && formData.order.trim().length === 0 ? 'border-red-500 focus:border-red-500' : 'border-white/20 focus:border-brand-orange'}`}
            placeholder="What would you like to order today?"
            required
          ></textarea>
          {touched.order && formData.order.trim().length === 0 && (
            <span className="text-red-500 text-xs font-bold">Please specify what you would like to order</span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="address" className="text-white/90 font-bold uppercase tracking-widest text-sm">Delivery Address</label>
          <textarea 
            id="address" 
            name="address" 
            value={formData.address}
            onChange={handleChange}
            onBlur={handleBlur}
            className={`bg-black/50 border p-4 text-white focus:outline-none transition-colors min-h-[100px] ${touched.address && formData.address.trim().length <= 10 ? 'border-red-500 focus:border-red-500' : 'border-white/20 focus:border-brand-orange'}`}
            placeholder="Your Complete Delivery Address"
            required
          ></textarea>
          {touched.address && formData.address.trim().length <= 10 && (
            <span className="text-red-500 text-xs font-bold">Delivery address must be more than 10 characters</span>
          )}
        </div>

        {status.message && (
          <div className={`p-4 border ${status.type === 'success' ? 'bg-green-500/10 border-green-500 text-green-400' : 'bg-red-500/10 border-red-500 text-red-400'}`}>
            {status.message}
          </div>
        )}

        <button 
          type="submit" 
          disabled={loading || !isFormValid}
          className="bg-brand-orange text-white py-4 px-8 mt-4 font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-brand-orange disabled:hover:text-white"
        >
          {loading ? 'Sending Order...' : 'Submit Order'}
        </button>
      </form>
    </div>
  );
};

export default OrderForm;
