import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { userService } from '../services/userService';
import type { CreateUserPayload } from '../types/user';
import { useToast } from '../hooks/useToast';
import { PageContainer } from '../components/PageContainer';
import { UserForm, type UserFormData } from '../components/UserForm';

/**
 * Editorial User Creation Page Component
 */
export const UserCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleCreateUser = async (formData: UserFormData) => {
    setSubmitting(true);
    setApiError(null);

    const payload: CreateUserPayload = {
      name: formData.name,
      username: formData.username,
      email: formData.email,
      phone: formData.phone,
      website: formData.website,
      address: {
        street: formData.street,
        suite: formData.suite,
        city: formData.city,
        zipcode: formData.zipcode,
      },
      company: {
        name: formData.companyName,
        catchPhrase: formData.catchPhrase || 'Directory User Entry',
        bs: 'user portal profile',
      },
    };

    try {
      const createdUser = await userService.createUser(payload);
      showSuccess(
        `User "${createdUser.name}" created successfully! (Mock ID #${createdUser.id})`,
        'User Created'
      );

      setTimeout(() => {
        navigate('/');
      }, 1000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create user. Please try again.';
      setApiError(errorMessage);
      showError(errorMessage, 'Failed to Create User');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageContainer title="" className="space-y-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
        >
          <span>← Cancel and return</span>
        </Link>
        <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest">
          NEW USER REGISTRATION
        </span>
      </div>

      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Create New User
        </h1>
        <p className="text-slate-400 text-sm mt-1 leading-relaxed">
          Register a new individual profile into the system directory.
        </p>
      </div>

      <UserForm
        onSubmit={handleCreateUser}
        onCancel={() => navigate('/')}
        isEditing={false}
        submitting={submitting}
        apiError={apiError}
      />
    </PageContainer>
  );
};

export default UserCreatePage;
