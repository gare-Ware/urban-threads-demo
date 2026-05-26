import ProductCard from './components/ProductCard.jsx'
import classicWhiteTee from './assets/classic-white-tee.png'
import sunsetRedShirt from './assets/sunset-red-shirt.png'
import midnightBlack from './assets/midnight-black.png'

const products = [
  {
    name: 'Classic White Tee',
    price: '29$',
    tags: ['Cotton', 'Unisex', 'Basic'],
    image: classicWhiteTee,
  },
  {
    name: 'Sunset Red Shirt',
    price: '35$',
    tags: ['Premium', 'Cotton', 'Summer'],
    image: sunsetRedShirt,
  },
  {
    name: 'Midnight Black',
    price: '32$',
    tags: ['Classic', 'Cotton', 'Everyday'],
    image: midnightBlack,
  },
]

export default function App() {
  return (
    <main className="min-h-screen bg-canvas px-6 py-12">
      <header className="flex flex-col items-center gap-2 pb-12">
        <h1 className="text-[36px] font-medium leading-10 tracking-[0.135em] text-olive">
          URBAN THREADS
        </h1>
        <p className="text-sm leading-5 tracking-[0.09em] text-sage-dark">
          PREMIUM T-SHIRTS
        </p>
      </header>

      <section className="mx-auto flex max-w-[1200px] flex-wrap justify-center gap-8">
        {products.map((product) => (
          <ProductCard key={product.name} {...product} />
        ))}
      </section>
    </main>
  )
}
