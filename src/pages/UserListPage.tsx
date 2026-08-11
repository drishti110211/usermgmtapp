import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUsers } from '../hooks/useUsers';
import type { User } from '../types/user';
import { userService } from '../services/userService';
import { useToast } from '../hooks/useToast';
import { PageContainer } from '../components/PageContainer';
import { UserStats } from '../components/UserStats';
import { DirectoryToolbar, type FilterTab, type ViewMode } from '../components/DirectoryToolbar';
import { UserRow } from '../components/UserRow';
import { UserCard } from '../components/UserCard';
import { SkeletonRow } from '../components/SkeletonRow';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { DeleteConfirmModal } from '../components/DeleteConfirmModal';

/**
 * Editorial People Directory Workspace Page
 */
export const UserListPage: React.FC = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();

  const {
    users,
    filteredUsers,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    refetch,
    removeUserFromState,
  } = useUsers();

  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('list');

  const [userToDelete, setUserToDelete] = useState<User | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    if (error) {
      showError(error, 'Directory Error');
    }
  }, [error, showError]);

  const displayUsers = useMemo(() => {
    const list = [...filteredUsers];
    if (activeFilter === 'alphabetical') {
      return list.sort((a, b) => a.name.localeCompare(b.name));
    }
    if (activeFilter === 'recent') {
      return list.sort((a, b) => b.id - a.id);
    }
    return list;
  }, [filteredUsers, activeFilter]);

  const latestUser = users.length > 0 ? users[users.length - 1] : null;

  const handleView = (id: number) => {
    navigate(`/users/${id}`);
  };

  const handleEdit = (id: number) => {
    navigate(`/users/${id}/edit`);
  };

  const handleOpenDeleteModal = (id: number) => {
    const target = users.find((u) => u.id === id) || null;
    setUserToDelete(target);
    setDeleteError(null);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    if (deleting) return;
    setIsDeleteModalOpen(false);
    setUserToDelete(null);
    setDeleteError(null);
  };

  const handleConfirmDelete = async () => {
    if (!userToDelete) return;

    setDeleting(true);
    setDeleteError(null);

    try {
      await userService.deleteUser(userToDelete.id);
      removeUserFromState(userToDelete.id);
      showSuccess(`User "${userToDelete.name}" was removed from directory.`, 'User Deleted');
      setIsDeleteModalOpen(false);
      setUserToDelete(null);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Failed to delete user. Please try again.';
      setDeleteError(errorMessage);
      showError(errorMessage, 'Deletion Failed');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <PageContainer title="" className="space-y-6">
      {/* 1. EDITORIAL PAGE INTRO HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-blue-400 mb-1">
            <span>PEOPLE DIRECTORY</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            "Everyone in one place."
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1.5 max-w-xl leading-relaxed">
            Centralized directory for credentials, contact profiles, and organization data across your system.
          </p>
        </div>

        {/* Live Indicator Badge */}
        <div className="flex items-center gap-2.5 bg-[#12151e] border border-white/[0.08] px-4 py-2 rounded-2xl shadow-inner shrink-0 self-start md:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <div className="flex flex-col text-xs">
            <span className="font-bold text-white font-mono">
              ● {users.length} {users.length === 1 ? 'PERSON' : 'PEOPLE'}
            </span>
            <span className="text-[10px] text-slate-500 font-mono">Updated moments ago</span>
          </div>
        </div>
      </div>

      {/* 2. INSIGHT STRIP */}
      <UserStats
        totalUsers={users.length}
        filteredCount={displayUsers.length}
        latestUser={latestUser}
      />

      {/* 3. DIRECTORY TOOLBAR */}
      <DirectoryToolbar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onRefresh={refetch}
        isLoading={loading}
      />

      {/* 4. CONTENT AREA STATES */}
      {/* Loading Skeleton */}
      {loading && <SkeletonRow count={6} viewMode={viewMode} />}

      {/* Error State */}
      {!loading && error && (
        <ErrorState
          title="Couldn't load the directory."
          message={error}
          onRetry={refetch}
        />
      )}

      {/* Empty State */}
      {!loading && !error && displayUsers.length === 0 && (
        <EmptyState
          searchTerm={searchTerm}
          onResetSearch={() => setSearchTerm('')}
          onReload={refetch}
        />
      )}

      {/* Users Display (List vs Grid view switcher) */}
      {!loading && !error && displayUsers.length > 0 && (
        <div className="space-y-2">
          {/* List View Column Headers */}
          {viewMode === 'list' && (
            <div className="hidden md:flex items-center justify-between px-5 text-[10px] font-mono font-semibold uppercase tracking-widest text-slate-500 pb-1">
              <div className="w-1/3">MEMBER & HANDLE</div>
              <div className="w-1/3">CONTACT DETAILS</div>
              <div className="w-1/4">LOCATION</div>
              <div className="shrink-0 text-right">ACTIONS</div>
            </div>
          )}

          {viewMode === 'list' ? (
            <div className="space-y-2.5">
              {displayUsers.map((user) => (
                <UserRow
                  key={user.id}
                  user={user}
                  onView={handleView}
                  onEdit={handleEdit}
                  onDelete={handleOpenDeleteModal}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayUsers.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  onView={handleView}
                  onEdit={handleEdit}
                  onDelete={handleOpenDeleteModal}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        user={userToDelete}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        deleting={deleting}
        error={deleteError}
      />
    </PageContainer>
  );
};

export default UserListPage;
