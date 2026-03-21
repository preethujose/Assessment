import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'

import { http } from '../../services'
import {  Product } from '../../types';
import { Endpoints } from '../../constants';


export const Products: React.FC = () => {
    const [list, setList] = useState<Product[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);

                const data = await http.fetchData(Endpoints.productList);
                setList(data.products);
            } catch (err: unknown) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Something went wrong");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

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