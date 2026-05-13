import './App.css'
import useFetch from './customHooks/useFetch'
import ProductCard from './component/ProductCard'

function App() {
  const { data, loading, error } = useFetch("https://api.escuelajs.co/api/v1/products");

  if (loading) {
    return (
      <div className='bg-gray-900 flex items-center justify-center h-screen'>
        <h1 className='text-3xl text-gray-200'>Loading...</h1>
      </div>
    )
  }

  if (error) {
    return (
      <div className='bg-gray-900 flex items-center justify-center h-screen'>
        <h1 className='text-3xl text-red-400'>{error}</h1>
      </div>
    )
  }

  return (
    <div>
      <div className='grid grid-cols-4 gap-5 justify-center items-center px-10 py-10'>
        {data && data.map((item) => {
          return (
            <ProductCard key={item.id} name={item.title} images={item.images} description={item.description} price={item.price} />
          )
        })}
      </div>
    </div >
  )
}

export default App
