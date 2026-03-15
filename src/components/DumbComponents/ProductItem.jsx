

const ProductItem = ({ product}) => {
  return (
    <div className="product-card" style={{
      width: "260px",
      border: "1px solid #e5e7eb",
      borderRadius: "10px",
      padding: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      background: "#fff",
      overflow: "hidden",
    }}>
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
          borderRadius: "8px"
        }}
      />
      <h3 style={{fontSize:"18px", fontWeight:"600", marginTop:"10px"}}>{product.name}</h3>
      <p className="price" style={{color:"#2563eb", fontWeight:"bold", margin:"6px 0"}}>${product.price}</p>
      <p className="description" style={{fontSize:"14px", color:"#555"}}>{product.description}</p>
    </div>
  );
};

export default ProductItem;
