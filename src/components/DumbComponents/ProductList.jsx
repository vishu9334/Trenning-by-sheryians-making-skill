
import ProductItem from "../DumbComponents/ProductItem.jsx";

const ProductList = ({ product}) => {
  if (!product.length) {
    return <p>No products available.</p>;
  }

  return (
    <div className="product-list" style={{width:"100%", minHeight:"100vh", backgroundColor:"orange", display:"flex", justifyContent:"flex-start", alignItems:"center", gap:"20px", flexDirection:"column", padding:"20px"}}>
      <h2 style={{marginTop:"10px", fontSize:"40px", width:"50%", backgroundColor:"red"}}>PRODUCT CATELOG</h2>
      <div className="products-grid" style={{display:"flex", flexWrap:"wrap", justifyContent:"center", gap:"20px"}}>
        {product.map((product) => (
          <ProductItem 
            key={product.id}
            product={product}
          />
          
        ))}
      </div>
    </div>
  );
};

export default ProductList;
