
import { useQuery} from "@tanstack/react-query";
import * as api from "../services/api.js";

export const useProducts = () => {
  const {
    data: products = [],
    isLoading: isFetching,
    error: fetchError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: api.getProducts,
  });

  return {
    products,
    isFetching,
    fetchError: fetchError?.message,

  };
};
