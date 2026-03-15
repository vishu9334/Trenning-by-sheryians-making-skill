import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createProduct } from '../services/api.js';
export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    // The function that performs the request
    mutationFn: (newProduct) => createProduct(newProduct),

    // What happens when the request starts (optional)
    onMutate: async (newProduct) => {
      console.log('Attempting to create:', newProduct);
    },

    // What happens on success
    onSuccess: (data) => {
      // Invalidate the 'products' query to trigger a background refetch
    //   queryClient.invalidateQueries({ queryKey: ['products'] });
    //   alert(`Product "${data.image} ${data.name} ${data.description}" created successfully!`);
            queryClient.setQueryData(["products"], (oldProducts = []) => {
    return [data, ...oldProducts];
  });

},

    // What happens on error
    onError: (error) => {
      console.error('Mutation Error:', error.message);
    },
  });
};