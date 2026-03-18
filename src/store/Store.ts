import { createStore, combineReducers } from 'redux'
import cart from './reducers/cartReducer'

const rootReducers = combineReducers(
    {
        cart: cart,
    }
);
const store = createStore(rootReducers)

export default store;