"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export default function CartIcon() {

  const [count,setCount] = useState(0)

  const updateCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]")

    const total = cart.reduce(
      (sum:number,item:any)=>sum + item.quantity,
      0
    )

    setCount(total)
  }

  useEffect(()=>{
    updateCount()

    window.addEventListener("storage",updateCount)

    return ()=>{
      window.removeEventListener("storage",updateCount)
    }

  },[])

  return (
    <Link href="/cart">
      <div className="relative cursor-pointer">

        🛒

        {count > 0 && (
          <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 rounded-full">
            {count}
          </span>
        )}

      </div>
    </Link>
  )
}