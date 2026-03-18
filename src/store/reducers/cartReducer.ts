import { CartState } from "../../types";
import { ADD_TO_CART, REMOVE_FROM_CART } from "../actions/action";

const savedCart = localStorage.getItem("cart");
const initialState: CartState = savedCart
  ? JSON.parse(savedCart)
  : {
      list: [],
      qty: 0,
    };


const cart = (state = initialState, actions: any) => {
    switch (actions.type) {
        case ADD_TO_CART:
            const newState = {
                ...state,
                list: [...state.list, actions.payload],
                qty: state.qty + 1
            }
            localStorage.setItem("cart", JSON.stringify(newState));
            return newState
        case REMOVE_FROM_CART:
            const updatedState = {
                ...state,
                list: state.list.filter((item) => item.id !== actions.payload),
                qty: state.qty - 1
            };
            localStorage.setItem("cart", JSON.stringify(updatedState));
            return updatedState;

        default:
            return state

    }

}
export default cart