import {useState} from "react";

import { useCreateProduct } from '../../hooks/useCreateProduct.js';

export const ProductForm = () => {
  
  const { mutate, isPending, isError, error } = useCreateProduct();
const [formData, setFormData]=useState({
    image:"",
    price:"",
    description:""
})
  const handleChange = (e) => {
   const {name, value} = e.target;
    setFormData({
        ...formData,
        [name]:value
    })
  };
  const handleSubmit = (e)=>{
    e.preventDefault()
    mutate(formData, {
    onSuccess: () => {
      setFormData({
        image: "",
        price: "",
        description: ""
      });
    }
  });
  }

  return (
 <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="image"
        placeholder="Image URL"
        value={formData.image}
        onChange={handleChange}
      />

      <input
        type="number"
        name="price"
        placeholder="Price"
        value={formData.price}
        onChange={handleChange}
      />

      <input
        type="text"
        name="description"
        placeholder="description"
        value={formData.description}
        onChange={handleChange}
      />

      <button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Add Product"}
      </button>

      {isError && <p style={{ color: "red" }}>Error: {error.message}</p>}
    </form>
  );
};