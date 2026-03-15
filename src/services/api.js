import axios from "axios";

const API_BASE_URL ="https://fakestoreapi.com";


export const getProducts = async () => {
  const response = await axios.get(`${API_BASE_URL}/products`);
  return response.data;
};


export const createProduct = async(productData)=>{
  const response = await axios.post(`${API_BASE_URL}/products`,productData);

  return response.data;
}
