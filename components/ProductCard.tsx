"use client"

import { useState } from "react"

export default function ProductCard({ product }: any) {

  const [qty, setQty] = useState(1)

  const addToCart = () => {

    const cart = JSON.parse(localStorage.getItem("cart") || "[]")

    const exist = cart.find((p:any) => p.id === product.id)

    if(exist){
      exist.quantity += qty
    }else{
      cart.push({
        ...product,
        quantity: qty
      })
    }

    localStorage.setItem("cart", JSON.stringify(cart))

    window.dispatchEvent(new Event("storage"))

    alert("Added to cart!")
  }

  return (
    <div className="border rounded-xl p-4 shadow">

      <img
        src={product.image}
        className="w-full h-40 object-contain"
      />

      <h2 className="text-lg font-bold mt-2">
        {product.name}
      </h2>

      <p className="text-blue-600 font-semibold">
        ${product.price}
      </p>

      <div className="flex gap-2 mt-3">

        <input
          type="number"
          min="1"
          value={qty}
          onChange={(e)=>setQty(Number(e.target.value))}
          className="border w-16 p-1"
        />

        <button
          onClick={addToCart}
          className="bg-black text-white px-3 py-1 rounded"
        >
          Add to Cart
        </button>

      </div>

    </div>
  )
}