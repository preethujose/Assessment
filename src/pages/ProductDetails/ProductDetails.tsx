import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import { http } from '../../services'
import { Product, StoreType } from '../../types'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { addToCart } from '../../store/actions/action'
import { Endpoints } from '../../constants'

export const ProductDetails = () => {
    const { list } = useAppSelector((state: StoreType) => state.cart);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const { productId } = useParams()
    const dispatch = useAppDispatch()
    const isProdctInCart = list.some((item) => item.id === selectedProduct?.id)

    useEffect(() => {
        const getProductDetails = async (id: string) => {
            try {
                setLoading(true)
                const res = await (http.fetchData(Endpoints.productDetails(id)))
                setSelectedProduct(res)
            }

            catch (err: unknown) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Something went wrong");
                }
            }
            finally{
                setLoading(false)
            }

        }
        if (productId !== null && productId !== undefined) {
            getProductDetails(productId)

        }
    }, [productId])

    const handleAddToCart = (): void => {
        if (selectedProduct !== null) {
            dispatch(addToCart(selectedProduct))

        }
    }
    return (
        <div>
            <h1>Product Details</h1>
            {
                loading ? <div>Loading Product Details...</div>
                    :
                    <div>
                        <div>{selectedProduct?.title}</div>
                        {selectedProduct?.images !== undefined && selectedProduct?.images.length > 0 && <div>
                            {selectedProduct?.images.map((img) => (
                                <img src={img} alt="" style={{ height: "100px", width: "100px" }} />
                            ))
                            }
                        </div>
                        }
                        <div>{selectedProduct?.description}</div>
                        <div>{selectedProduct?.price}</div>
                        {!isProdctInCart &&
                            <button onClick={handleAddToCart}
                                style={{ padding: "20px", color: 'white', background: 'blue' }}>
                                Add To Cart</button>
                        }
                    </div>
            }
        </div>
    )
}