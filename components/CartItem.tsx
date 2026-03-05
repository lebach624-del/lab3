"use client"

export default function CartItem({ item, updateCart }: any) {

 const increase = () => {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]")

  const index = cart.findIndex((p:any)=>p.id === item.id)

  cart[index].quantity += 1

  localStorage.setItem("cart",JSON.stringify(cart))
  updateCart()
 }

 const decrease = () => {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]")

  const index = cart.findIndex((p:any)=>p.id === item.id)

  if(cart[index].quantity > 1){
   cart[index].quantity -= 1
  }

  localStorage.setItem("cart",JSON.stringify(cart))
  updateCart()
 }

 const remove = () => {
  const cart = JSON.parse(localStorage.getItem("cart") || "[]")

  const newCart = cart.filter((p:any)=>p.id !== item.id)

  localStorage.setItem("cart",JSON.stringify(newCart))
  updateCart()
 }

 return (
  <div className="border p-4 flex justify-between items-center">

   <div>
    <h2 className="font-bold">{item.name}</h2>
    <p>${item.price}</p>
    <p>Quantity: {item.quantity}</p>
   </div>

   <div className="flex gap-2">

    <button onClick={increase} className="bg-green-500 text-white px-2">
     +
    </button>

    <button onClick={decrease} className="bg-yellow-500 text-white px-2">
     -
    </button>

    <button onClick={remove} className="bg-red-500 text-white px-2">
     Remove
    </button>

   </div>

  </div>
 )
}