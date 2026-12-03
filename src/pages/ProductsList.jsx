import Product from '../components/Product';
import { Spinner } from '../components/Spinner';
import { useState, useEffect } from 'react';
import { useProductsStore } from '../stores/ProductsStore';

const ProductsList = () => { /* TODO --> loading and pagination */
	// LOADING AND ERROR STATES
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // STORES
  const products = useProductsStore((state) => state.products);
  // ACTIONS
  const fillProducts = useProductsStore((state) => state.fillProducts);

  // TESTING API FETCH REMOVE WHEN CONSTRUCTING MAIN PRODUCTS LIST COMPONENT
  useEffect(() => {
    let ignore = false; // USED FOR STRICT MODE

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch('https://dummyjson.com/products');

        if (!response.ok) {
          throw new Error(`Error: ${response.status}`);
        }

        const data = await response.json();
        if (!ignore) fillProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 1000);
      }
    }

    fetchData();

    return () => ignore = true;
  }, []);

  if (loading) {
    return (
      <div className="flex w-full pt-20 pb-20 items-center justify-center">
        <Spinner />
      </div>
    )
  }
  
  if (error) return <h2 className="text-md w-full text-center pt-20 pb-20">There was an error. Please try again. {error}</h2>

  return (
    <div className='w-screen flex p-3 flex-col items-center'>
			<h2 className='text-2xl w-full text-center pt-5 pb-8 border-b border-gray-400'>Welcome to JayMart!</h2>
			{products.map((product) => {
					return <Product key={product.id} product={product} />
			})}
    </div>
  )
}

export default ProductsList;