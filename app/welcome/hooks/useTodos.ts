import { useQuery, useMutation, useQueryClient } from 'react-query';
import axios from 'axios';
import type { Todo } from '../types';

const API_BASE = 'https://jsonplaceholder.typicode.com';

export const useTodos = () => {
  return useQuery<Todo[]>('todos', async () => {
    const { data } = await axios.get(`${API_BASE}/todos`);
    return data;
  }, {
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000,
  });
};

export const useToggleTodo = () => {
  const queryClient = useQueryClient();
  
  return useMutation(
    async (id: number) => {
      // Optimistic update - in real app would call API
      return id;
    },
    {
      onMutate: async (id) => {
        await queryClient.cancelQueries('todos');
        const previous = queryClient.getQueryData<Todo[]>('todos');
        
        queryClient.setQueryData<Todo[]>('todos', (old) =>
          old?.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ) ?? []
        );
        
        return { previous };
      },
      onError: (_err, _id, context) => {
        queryClient.setQueryData('todos', context?.previous);
      },
    }
  );
};
