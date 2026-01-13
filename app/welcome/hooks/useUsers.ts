import { useQuery } from 'react-query';
import axios from 'axios';
import { useMemo } from 'react';
import type { User } from '../types';

const API_BASE = 'https://jsonplaceholder.typicode.com';

export const useUsers = () => {
  const query = useQuery<User[]>('users', async () => {
    const { data } = await axios.get(`${API_BASE}/users`);
    return data;
  }, {
    staleTime: 10 * 60 * 1000,
  });

  const userMap = useMemo(() => {
    if (!query.data) return {};
    return query.data.reduce((acc, user) => {
      acc[user.id] = user;
      return acc;
    }, {} as Record<number, User>);
  }, [query.data]);

  return { ...query, userMap };
};
