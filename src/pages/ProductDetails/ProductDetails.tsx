import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Product } from '../../types'
import { useAppDispatch } from '../../store/hooks'
import { addToCart } from '../../store/actions/action'
import { Endpoints } from '../../constants'

export const ProductDetails = () => {
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(false)
    const { productId } = useParams()
    const dispatch = useAppDispatch()

    useEffect(() => {
        if (productId !== null && productId!==undefined) {
            fetch(Endpoints.productDetails(productId))
                .then((res) => {
                    if (!res.ok) throw new Error("Failed to fetch product");
                    return res.json();
                })
                .then((data) => {
                    setSelectedProduct(data);
                })
                .catch((err) => {
                    console.error(err);
                })
                .finally(() => setLoading(false));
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
                        <button onClick={handleAddToCart}
                            style={{ padding: "20px", color: 'white', background: 'blue' }}>
                            Add To Cart</button>
                    </div>
            }
        </div>
    )
}