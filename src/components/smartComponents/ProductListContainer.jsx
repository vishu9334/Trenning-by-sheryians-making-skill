

import { useProducts } from "../../hooks/useProducts.js";
import ProductList from "../DumbComponents/ProductList.jsx";
import LoadingSpinner from "../DumbComponents/LoadingSpinner.jsx";
import ErrorMessage from "../DumbComponents/ErrorMessage.jsx";

const ProductListContainer = () => {
  const { 
    products, 
    isFetching, 
    fetchError, 
  } = useProducts();
console.log("Producting", products)
 if(isFetching) return <LoadingSpinner />
  if (fetchError) return <ErrorMessage message={fetchError} />;

  return (
    <ProductList 
      product={products} 
    />
  );
};

export default ProductListContainer;
