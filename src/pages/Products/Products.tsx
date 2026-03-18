import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'
import { Product } from '../../types';
import { Endpoints } from '../../constants';


export const Products: React.FC = () => {
    const [list, setList] = useState<Product[]>([])
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()
    useEffect(() => {
        fetch(Endpoints.productList).then((response) => {
            if (!response.ok) {
                throw new Error("Failed to fetch data");
            }
            return response.json();
        })
            .then((data) => {
                setList(data.products);
                setLoading(false);
            })
            .catch((err) => {
                setList(err.message);
                setLoading(false);
            });
    }, [])
    return (
        <div>
            <h1>Products</h1>
            {
                loading ? <div>Loading..</div>
                    : list.length > 0 ? (
                        <div>
                            {list.map((item) => (
                                <div key={item.id}
                                    onClick={() => navigate(`/product/${item.id}`)}
                                    style={{ cursor: "pointer", marginBottom: "20px" }}>
                                    <h2>{item.title}</h2>
                                    <img src={item.thumbnail} alt="image1"></img>
                                    <p>{`$ ${item.price}`}</p>

                                </div>
                            ))}
                        </div>
                    ) : (
                        <div>No products found</div>
                    )
            }
        </div>
    )
}