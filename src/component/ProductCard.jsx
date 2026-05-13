import { useState } from 'react'

function ProductCard({ name, price, description, images }) {
  const [index, setIndex] = useState(0)
  const safeImages = Array.isArray(images) ? images : []
  const noOfImage = safeImages.length - 1
  
  return (
    <div
      className='bg-white border border-gray-300 rounded-2xl shadow-md w-85 hover:transform hover:scale-102 hover:-translate-y-2 transistion-all duration-200'
    >
      <div className="h-60 flex items-center bg-gray-100 rounded-t-2xl relative overflow-hidden">

        {safeImages.length > 0 && (
          <div>
            <img src={safeImages[index]} alt={name} />
            <div>
              <p
              onClick={() => setIndex(index > 0 ? index - 1 : noOfImage - 1)}
              className="absolute bottom-2 left-2 text-gray-400 bg-white hover:bg-gray-50 w-8 h-8 rounded-full text-lg flex items-center justify-center shadow-lg cursor-pointer">
                <ion-icon
                
                name="chevron-back-outline"></ion-icon>
              </p>
              <p
              onClick={()=>setIndex(index >=noOfImage ? 0 : index+1)} 
              className="absolute bottom-2 right-2 text-gray-400 bg-white hover:bg-gray-50 w-8 h-8 rounded-full text-lg flex items-center justify-center shadow-lg cursor-pointer">
                <ion-icon name="chevron-forward-outline"></ion-icon>
              </p>
            </div>
          </div>
        )}
        <p 
        
        className={`absolute top-2 right-2 text-gray-400 bg-white w-8 h-8 rounded-full text-lg flex items-center justify-center shadow-lg cursor-pointer hover:text-pink-500 transition-all duration-200`}>
          <ion-icon name="heart"></ion-icon>
        </p>
      </div>

      <div className='flex gap-2 flex-col p-4'>
        <h2 className='text-gray-700 font-bold text-[1.5rem] line-clamp-1'>{name}</h2>
        <h2>{description}</h2>
        <div className='flex font-bold gap-2 items-center'>
          <h1 className='text-blue-600 text-2xl'>Rs. {price}</h1>
          {/* <p className='text-gray-500 line-through text-sm'>Rs. {price}</p> */}
        </div>

        <button
          className='bg-blue-600 hover:bg-blue-700 w-full py-2 rounded-lg font-bold text-white cursor-pointer'
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard
