import { useState, useEffect, useCallback, useMemo } from 'react';
import type { User } from '../types/user';
import { userService } from '../services/userService';

/**
 * Custom React Hook to manage fetching, loading, error, and client-side search filtering.
 * Keeps the master fetched users array separate from the dynamically filtered users array.
 */
export const useUsers = () => {
  // Master state storing the original fetched users array from API
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Search input state
  const [searchTerm, setSearchTerm] = useState<string>('');

  /**
   * Fetches users from the API via userService once on mount or when refetching.
   */
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await userService.getUsers();
      setUsers(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred while fetching users.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch users on hook mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  /**
   * Removes a user from the master frontend state immediately after successful deletion
   */
  const removeUserFromState = useCallback((id: number) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  }, []);

  /**
   * Client-side search filtering logic:
   * Uses useMemo to compute filteredUsers instantly whenever searchTerm or users changes.
   * Matches against: Name, Username, Email, and Phone fields without sending API requests per keystroke.
   */
  const filteredUsers = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    // Return full master array if search query is empty
    if (!term) return users;

    return users.filter((user) => {
      const nameMatch = user.name.toLowerCase().includes(term);
      const usernameMatch = user.username.toLowerCase().includes(term);
      const emailMatch = user.email.toLowerCase().includes(term);
      const phoneMatch = user.phone.toLowerCase().includes(term);
      const companyMatch = user.company?.name ? user.company.name.toLowerCase().includes(term) : false;

      return nameMatch || usernameMatch || emailMatch || phoneMatch || companyMatch;
    });
  }, [users, searchTerm]);

  return {
    users, // Master fetched array
    filteredUsers, // Filtered array based on search
    loading,
    error,
    searchTerm,
    setSearchTerm,
    refetch: fetchUsers,
    setUsers,
    removeUserFromState,
  };
};

export default useUsers;
