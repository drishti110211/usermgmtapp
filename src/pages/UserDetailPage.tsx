import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import type { User } from '../types/user';
import { userService } from '../services/userService';
import { useToast } from '../hooks/useToast';
import { PageContainer } from '../components/PageContainer';
import { Button } from '../components/Button';
import { UserAvatar } from '../components/UserAvatar';
import { ErrorState } from '../components/ErrorState';
import { SkeletonRow } from '../components/SkeletonRow';
import { formatWebsite } from '../utils/formatters';

/**
 * Editorial User Profile Detail Page Component
 * Two-column desktop layout with sectioned profile cards, metadata badges, and direct edit triggers.
 */
export const UserDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showError } = useToast();

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const numericId = id ? parseInt(id, 10) : NaN;
  const isInvalidId = isNaN(numericId) || numericId <= 0;

  const fetchUser = useCallback(async () => {
    if (isInvalidId) {
      setLoading(false);
      const invalidMsg = 'Invalid user ID format provided.';
      setError(invalidMsg);
      showError(invalidMsg, 'User Not Found');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await userService.getUserById(numericId);
      setUser(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load user details.';
      setError(errorMessage);
      setUser(null);
      showError(errorMessage, 'Profile Load Failure');
    } finally {
      setLoading(false);
    }
  }, [numericId, isInvalidId, showError]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return (
    <PageContainer title="" className="space-y-6 max-w-5xl">
      {/* Back Link & Page Title */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors"
        >
          <span>← Back to Directory</span>
        </Link>
        <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">
          USER PROFILE
        </span>
      </div>

      {/* 1. Loading Skeleton */}
      {loading && <SkeletonRow count={3} viewMode="list" />}

      {/* 2. Error State */}
      {!loading && (error || isInvalidId) && (
        <ErrorState
          title={isInvalidId ? 'Invalid User ID' : 'Error Loading Profile'}
          message={error || 'The requested user ID format is invalid.'}
          onRetry={!isInvalidId ? fetchUser : undefined}
        />
      )}

      {/* 3. User Not Found State */}
      {!loading && !error && !user && !isInvalidId && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-12 text-center shadow-2xl space-y-4 max-w-md mx-auto">
          <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto">
            ?
          </div>
          <h3 className="text-lg font-bold text-white">User Not Found</h3>
          <p className="text-slate-400 text-xs leading-relaxed">
            No profile record exists for ID <code className="font-mono text-indigo-400">#{id}</code>.
          </p>
          <Button variant="primary" size="sm" onClick={() => navigate('/')}>
            Back to Directory
          </Button>
        </div>
      )}

      {/* 4. Main Profile View Layout */}
      {!loading && user && (
        <div className="space-y-6">
          {/* Header Profile Card */}
          <div className="bg-slate-900 border border-slate-800/90 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative overflow-hidden">
            <div className="flex items-center gap-5 z-10">
              <UserAvatar name={user.name} size="xl" />
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {user.name}
                </h1>
                <p className="text-indigo-400 font-mono text-sm font-semibold mt-0.5">
                  @{user.username}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    ● Active Directory Profile
                  </span>
                  <span className="text-slate-500 font-mono">ID: #{user.id}</span>
                </div>
              </div>
            </div>

            <div className="z-10 w-full sm:w-auto">
              <Button
                variant="primary"
                className="w-full sm:w-auto"
                onClick={() => navigate(`/users/${user.id}/edit`)}
                leftIcon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                  </svg>
                }
              >
                Edit User
              </Button>
            </div>
          </div>

          {/* Two-Column Grid Layout on Desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Column 1: CONTACT & METADATA */}
            <div className="space-y-6">
              {/* Contact Card */}
              <div className="bg-slate-900 border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
                <div className="flex items-center gap-2.5 border-b border-slate-800/80 pb-3">
                  <span className="text-indigo-400 font-mono font-bold text-xs">01</span>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white">
                    CONTACT INFORMATION
                  </h3>
                </div>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div>
                    <span className="text-slate-500 block text-[11px] font-semibold uppercase tracking-wider mb-0.5">
                      Email Address
                    </span>
                    <a href={`mailto:${user.email}`} className="text-indigo-400 font-medium hover:underline break-all">
                      {user.email}
                    </a>
                  </div>

                  <div>
                    <span className="text-slate-500 block text-[11px] font-semibold uppercase tracking-wider mb-0.5">
                      Phone Number
                    </span>
                    <a href={`tel:${user.phone}`} className="text-slate-200 font-medium hover:text-white">
                      {user.phone}
                    </a>
                  </div>

                  <div>
                    <span className="text-slate-500 block text-[11px] font-semibold uppercase tracking-wider mb-0.5">
                      Website
                    </span>
                    <a
                      href={formatWebsite(user.website)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-400 font-medium hover:underline flex items-center gap-1"
                    >
                      <span>{user.website}</span>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              {/* Metadata Card */}
              <div className="bg-slate-900 border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-slate-500">Record ID</span>
                  <span className="font-mono text-white font-bold">#{user.id}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-slate-500">Source Provider</span>
                  <span className="text-slate-300 font-medium">JSONPlaceholder API</span>
                </div>
              </div>
            </div>

            {/* Column 2: LOCATION & ORGANIZATION */}
            <div className="space-y-6">
              {/* Location Card */}
              <div className="bg-slate-900 border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
                <div className="flex items-center gap-2.5 border-b border-slate-800/80 pb-3">
                  <span className="text-purple-400 font-mono font-bold text-xs">02</span>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white">
                    LOCATION & ADDRESS
                  </h3>
                </div>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div>
                    <span className="text-slate-500 block text-[11px] font-semibold uppercase tracking-wider mb-0.5">
                      Street & Suite
                    </span>
                    <span className="text-slate-200 font-medium">
                      {user.address?.street || 'N/A'}, {user.address?.suite || ''}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-slate-500 block text-[11px] font-semibold uppercase tracking-wider mb-0.5">
                        City
                      </span>
                      <span className="text-slate-200 font-medium">{user.address?.city || 'N/A'}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[11px] font-semibold uppercase tracking-wider mb-0.5">
                        Zipcode
                      </span>
                      <span className="font-mono text-slate-300">{user.address?.zipcode || 'N/A'}</span>
                    </div>
                  </div>

                  {user.address?.geo && (
                    <div className="bg-slate-950 border border-slate-800 p-3 rounded-2xl flex items-center justify-between font-mono text-xs">
                      <span className="text-slate-500 text-[11px]">GEO COORDS</span>
                      <span className="text-indigo-400 font-semibold">
                        {user.address.geo.lat}, {user.address.geo.lng}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Organization Card */}
              <div className="bg-slate-900 border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
                <div className="flex items-center gap-2.5 border-b border-slate-800/80 pb-3">
                  <span className="text-cyan-400 font-mono font-bold text-xs">03</span>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white">
                    ORGANIZATION & COMPANY
                  </h3>
                </div>

                <div className="space-y-4 text-xs sm:text-sm">
                  <div>
                    <span className="text-slate-500 block text-[11px] font-semibold uppercase tracking-wider mb-0.5">
                      Company Name
                    </span>
                    <span className="text-indigo-400 font-bold text-base block">
                      {user.company?.name || 'N/A'}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-500 block text-[11px] font-semibold uppercase tracking-wider mb-0.5">
                      Catch Phrase
                    </span>
                    <p className="text-slate-300 italic text-xs leading-relaxed">
                      "{user.company?.catchPhrase || 'N/A'}"
                    </p>
                  </div>

                  <div>
                    <span className="text-slate-500 block text-[11px] font-semibold uppercase tracking-wider mb-0.5">
                      Business Strategy
                    </span>
                    <p className="text-slate-400 text-xs leading-relaxed capitalize font-mono">
                      {user.company?.bs || 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageContainer>
  );
};

export default UserDetailPage;
