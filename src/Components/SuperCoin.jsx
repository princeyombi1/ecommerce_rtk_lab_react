import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

export default function SuperCoin() {
    const [SuperCoin, setSuperCoin] = useState(0);
    const cartItems = useSelector(state=>state.cart.cartItems);
    const montantTotal = cartItems.reduce((total, item)=> total + item.price*item.quantity, 0);
    
    useEffect(()=>{
        if (montantTotal <100) {
            setSuperCoin(0)
        }else if (montantTotal>=100 && montantTotal<200) {
            setSuperCoin(10)
        }else if(montantTotal>=200 && montantTotal<300){
            setSuperCoin(20)
        }else{
            setSuperCoin(30)
        }
    }, [montantTotal])

  return (
    <div>
        <h2>Super Coin</h2>
        <p>
            Vous avez gagnez {SuperCoin} pièces pour votre fidelité.
        </p>
    </div>
  )
}
