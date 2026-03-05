import ProductCard from "@/components/ProductCard"
import { products } from "@/data/products"
import CartIcon from "@/components/CartIcon"

export default function Home() {

  return (

    <div className="p-10">

      <div className="flex justify-between mb-6">

        <h1 className="text-3xl font-bold">
          Products
        </h1>

        <CartIcon/>

      </div>

      <div className="grid md:grid-cols-3 gap-6">

        {products.map((p)=>(
          <ProductCard key={p.id} product={p}/>
        ))}

      </div>

    </div>
  )
}