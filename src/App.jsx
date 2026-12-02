import './App.css';
import SearchBar from './components/SearchBar';
import CartButton from './components/CartButton';
import ProductsList from './pages/ProductsList';
import { BrowserRouter, Routes, Route } from 'react-router';

function App() {
  return (
    <div id='app'>
      <div id='app-header' className='bg-amber-400 flex w-screen p-3 flex-wrap gap-3 items-center'>
        <h1 className='text-white text-3xl font-bold mr-auto'>JayMart</h1>
        <CartButton />
        <SearchBar />
      </div>
      <BrowserRouter>
        <Routes>
          <Route path={'/'} element={<ProductsList />} />
        </Routes>
      </BrowserRouter>
      <footer className='w-screen text-center mb-10 p-5'>&copy;2026 Jason Fernandez. All rights reserved.</footer>
    </div>
  )
}

export default App
