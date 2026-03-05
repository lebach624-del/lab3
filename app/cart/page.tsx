"use client"

import { useEffect, useState } from "react"
import CartItem from "@/components/CartItem"

export default function CartPage(){

 const [cart,setCart] = useState<any[]>([])

 const loadCart = () =>{
   const data = JSON.parse(localStorage.getItem("cart") || "[]")
   setCart(data)
 }

 useEffect(()=>{
   loadCart()
 },[])

 const total = cart.reduce(
   (sum:any,item:any)=> sum + item.price * item.quantity
 ,0)

 return(

  <div className="p-10">

   <h1 className="text-3xl font-bold mb-6">
     Shopping Cart
   </h1>

   <div className="space-y-4">

    {cart.map((item:any)=>(
      <CartItem
       key={item.id}
       item={item}
       updateCart={loadCart}
      />
    ))}

   </div>

   <h2 className="text-xl font-bold mt-6">
     Total: ${total}
   </h2>

  </div>

 )
}