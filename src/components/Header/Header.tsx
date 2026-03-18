import React from 'react'
import { useAppSelector } from '../../store/hooks';
import { StoreType } from '../../types';

export const Header=()=>{
    const cart = useAppSelector((state:StoreType) => state.cart);
    return(
        <div style={{height:"100px", background:"gray",color:"blue", fontSize:"20px"}}><h1>Header</h1>
        <p>Cart {cart.qty}</p>
        </div>
    )
}