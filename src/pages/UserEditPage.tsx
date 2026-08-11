import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import type { User, UpdateUserPayload } from '../types/user';
import { userService } from '../services/userService';
import { useToast } from '../hooks/useToast';
import { PageContainer } from '../components/PageContainer';
import { ErrorState } from '../components/ErrorState';
import { SkeletonRow } from '../components/SkeletonRow';
import { UserForm, type UserFormData } from '../components/UserForm';

/**
 * Editorial User Edit Page Component
 */
export const UserEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const numericId = id ? parseInt(id, 10) : NaN;
  const isInvalidId = isNaN(numericId) || numericId <= 0;

  const loadUser = useCallback(async () => {
    if (isInvalidId) {
      setLoading(false);
      const invalidMsg = 'Invalid user ID format provided.';
      setFetchError(invalidMsg);
      showError(invalidMsg, 'Failed to fetch user details');
      return;
    }

    setLoading(true);
    setFetchError(null);
    try {
      const data = await userService.getUserById(numericId);
      setUser(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch user details for editing.';
      setFetchError(errorMessage);
      showError(errorMessage, 'Failed to fetch user details');
    } finally {
      setLoading(false);
    }
  }, [numericId, isInvalidId, showError]);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const handleUpdateSubmit = async (formData: UserFormData) => {
    if (isInvalidId || submitting) return;

    setSubmitting(true);
    setSubmitError(null);

    const payload: UpdateUserPayload = {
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
        catchPhrase: formData.catchPhrase || user?.company?.catchPhrase || '',
        bs: user?.company?.bs || '',
      },
    };

    try {
      const updatedUser = await userService.updateUser(numericId, payload);
      showSuccess(`User "${updatedUser.name}" updated successfully!`, 'User Updated');

      setTimeout(() => {
        navigate(`/users/${numericId}`);
      }, 1000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update user. Please try again.';
      setSubmitError(errorMessage);
      showError(errorMessage, 'Failed to Update User');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageContainer title="" className="space-y-6 max-w-3xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
        <Link
          to={isInvalidId ? '/' : `/users/${id}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
        >
          <span>← Cancel and return</span>
        </Link>
        <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest">
          EDIT PROFILE #{id}
        </span>
      </div>

      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          {user ? `Edit ${user.name}` : `Edit User #${id}`}
        </h1>
        <p className="text-slate-400 text-sm mt-1 leading-relaxed">
          Modify contact details, address parameters, and organization settings.
        </p>
      </div>

      {/* 1. Loading Skeleton */}
      {loading && <SkeletonRow count={4} viewMode="list" />}

      {/* 2. Fetch Error State */}
      {!loading && fetchError && (
        <ErrorState
          title="Unable to Load User Data"
          message={fetchError}
          onRetry={loadUser}
        />
      )}

      {/* 3. User Form */}
      {!loading && user && (
        <UserForm
          initialData={user}
          onSubmit={handleUpdateSubmit}
          onCancel={() => navigate(`/users/${id}`)}
          isEditing={true}
          submitting={submitting}
          apiError={submitError}
        />
      )}
    </PageContainer>
  );
};

export default UserEditPage;
