import React, { useState } from 'react';
import type { User } from '../types/user';
import { Button } from './Button';
import { ErrorMessage } from './ErrorMessage';

export interface UserFormData {
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  companyName: string;
  catchPhrase: string;
}

interface UserFormProps {
  initialData?: User;
  onSubmit: (formData: UserFormData) => Promise<void>;
  onCancel: () => void;
  isEditing?: boolean;
  submitting?: boolean;
  apiError?: string | null;
}

/**
 * Editorial Application Form Component
 * Uses a split layout (Section Details on Left, Inputs on Right) on desktop for maximum visual distinction.
 */
export const UserForm: React.FC<UserFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  isEditing = false,
  submitting = false,
  apiError,
}) => {
  const [formData, setFormData] = useState<UserFormData>({
    name: initialData?.name || '',
    username: initialData?.username || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    website: initialData?.website || '',
    street: initialData?.address?.street || '',
    suite: initialData?.address?.suite || '',
    city: initialData?.address?.city || '',
    zipcode: initialData?.address?.zipcode || '',
    companyName: initialData?.company?.name || '',
    catchPhrase: initialData?.company?.catchPhrase || '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full Name is required.';
    }

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    }

    if (!formData.website.trim()) {
      newErrors.website = 'Website is required.';
    } else if (!/^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/.test(formData.website.trim().replace(/^https?:\/\//, ''))) {
      newErrors.website = 'Please enter a valid website domain.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8" noValidate>
      {apiError && <ErrorMessage message={apiError} />}

      {/* SECTION 1: PERSONAL INFORMATION */}
      <div className="bg-[#12151e] border border-white/[0.07] rounded-3xl p-6 sm:p-8 shadow-xl grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <span className="text-[10px] font-mono font-bold text-blue-400 uppercase tracking-[0.2em]">
            SECTION 01
          </span>
          <h3 className="text-lg font-bold text-white mt-1">Personal Details</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Core identity attributes used across the user directory.
          </p>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Full Name <span className="text-red-400">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Leanne Graham"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className={`w-full bg-[#0b0d11] border ${
                  errors.name
                    ? 'border-red-500 ring-1 ring-red-500'
                    : 'border-white/[0.08] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                } rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-600 transition-all outline-none`}
              />
              {errors.name && (
                <p id="name-error" className="mt-1 text-xs text-red-400 font-medium">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="username" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Username <span className="text-red-400">*</span>
              </label>
              <input
                id="username"
                name="username"
                type="text"
                value={formData.username}
                onChange={handleChange}
                placeholder="Bret"
                aria-invalid={!!errors.username}
                aria-describedby={errors.username ? 'username-error' : undefined}
                className={`w-full bg-[#0b0d11] border ${
                  errors.username
                    ? 'border-red-500 ring-1 ring-red-500'
                    : 'border-white/[0.08] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                } rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-600 font-mono transition-all outline-none`}
              />
              {errors.username && (
                <p id="username-error" className="mt-1 text-xs text-red-400 font-medium">
                  {errors.username}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: CONTACT DETAILS */}
      <div className="bg-[#12151e] border border-white/[0.07] rounded-3xl p-6 sm:p-8 shadow-xl grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <span className="text-[10px] font-mono font-bold text-sky-400 uppercase tracking-[0.2em]">
            SECTION 02
          </span>
          <h3 className="text-lg font-bold text-white mt-1">Contact Parameters</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Primary email address, phone, and website credentials.
          </p>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Email Address <span className="text-red-400">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Sincere@april.biz"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                className={`w-full bg-[#0b0d11] border ${
                  errors.email
                    ? 'border-red-500 ring-1 ring-red-500'
                    : 'border-white/[0.08] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                } rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-600 transition-all outline-none`}
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-xs text-red-400 font-medium">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Phone <span className="text-red-400">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="text"
                value={formData.phone}
                onChange={handleChange}
                placeholder="1-770-736-8031"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                className={`w-full bg-[#0b0d11] border ${
                  errors.phone
                    ? 'border-red-500 ring-1 ring-red-500'
                    : 'border-white/[0.08] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                } rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-600 font-mono transition-all outline-none`}
              />
              {errors.phone && (
                <p id="phone-error" className="mt-1 text-xs text-red-400 font-medium">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="website" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Website <span className="text-red-400">*</span>
              </label>
              <input
                id="website"
                name="website"
                type="text"
                value={formData.website}
                onChange={handleChange}
                placeholder="hildegard.org"
                aria-invalid={!!errors.website}
                aria-describedby={errors.website ? 'website-error' : undefined}
                className={`w-full bg-[#0b0d11] border ${
                  errors.website
                    ? 'border-red-500 ring-1 ring-red-500'
                    : 'border-white/[0.08] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                } rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-600 transition-all outline-none`}
              />
              {errors.website && (
                <p id="website-error" className="mt-1 text-xs text-red-400 font-medium">
                  {errors.website}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: ADDRESS & COMPANY */}
      <div className="bg-[#12151e] border border-white/[0.07] rounded-3xl p-6 sm:p-8 shadow-xl grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-[0.2em]">
            SECTION 03
          </span>
          <h3 className="text-lg font-bold text-white mt-1">Location & Company</h3>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Optional metadata specifying location address and organization details.
          </p>
        </div>

        <div className="lg:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="street" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Street Address
              </label>
              <input
                id="street"
                name="street"
                type="text"
                value={formData.street}
                onChange={handleChange}
                placeholder="Kulas Light"
                className="w-full bg-[#0b0d11] border border-white/[0.08] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-600 outline-none transition-all"
              />
            </div>

            <div>
              <label htmlFor="city" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                City
              </label>
              <input
                id="city"
                name="city"
                type="text"
                value={formData.city}
                onChange={handleChange}
                placeholder="Gwenborough"
                className="w-full bg-[#0b0d11] border border-white/[0.08] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-600 outline-none transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="companyName" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Company Name
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Romaguera-Crona"
                className="w-full bg-[#0b0d11] border border-white/[0.08] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-600 outline-none transition-all"
              />
            </div>

            <div>
              <label htmlFor="catchPhrase" className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Catch Phrase
              </label>
              <input
                id="catchPhrase"
                name="catchPhrase"
                type="text"
                value={formData.catchPhrase}
                onChange={handleChange}
                placeholder="Multi-layered client-server neural-net"
                className="w-full bg-[#0b0d11] border border-white/[0.08] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-600 outline-none transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* STICKY DESKTOP ACTION BAR */}
      <div className="sticky bottom-4 z-20 bg-[#12151e]/95 backdrop-blur-md border border-white/[0.08] p-4 rounded-2xl shadow-2xl flex items-center justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          isLoading={submitting}
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          {isEditing ? 'Save Changes' : 'Save User'}
        </Button>
      </div>
    </form>
  );
};

export default UserForm;
