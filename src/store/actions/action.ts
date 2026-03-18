import { Product } from "../../types";

export const ADD_TO_CART = "ADD_TO_CART";
export const REMOVE_FROM_CART = "REMOVE_FROM_CART";

export const addToCart = (payload: Product) => {
  return {
    type: ADD_TO_CART,
    payload: payload,
  };
};
export const removeFromCart = (id: number) => {
  return {
    type: REMOVE_FROM_CART,
    payload: id,
  };
};