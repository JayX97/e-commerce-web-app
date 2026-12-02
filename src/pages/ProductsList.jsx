import Product from '../components/Product';
import { useEffect } from 'react';
import { useProductsStore } from '../stores/ProductsStore';

const ProductsList = () => {
	// STORES
  const products = useProductsStore((state) => state.products);
  // ACTIONS
  const fillProducts = useProductsStore((state) => state.fillProducts);

  // TESTING API FETCH REMOVE WHEN CONSTRUCTING MAIN PRODUCTS LIST COMPONENT
  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      const response = await fetch('https://dummyjson.com/products');
      const data = await response.json();

      if (!ignore) fillProducts(data.products);
    }

    fetchData();

    return () => ignore = true;
  }, []);

  return (
    <div className='w-screen flex p-3 flex-col items-center'>
			<h2 className='text-2xl w-full text-center pt-5 pb-8 border-b border-gray-400'>Welcome to JayMart!</h2>
			{products.map((product) => { // ADD KEYS TO EACH PRODUCT
					return <Product key={product.id} product={product} />
			})}
    </div>
  )
}

export default ProductsList;