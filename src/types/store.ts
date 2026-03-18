import { Product } from "./products";

export interface CartState{
    list:Product[],
    qty:number
}
export interface StoreType{
    cart:CartState
}