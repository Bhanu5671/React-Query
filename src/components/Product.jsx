import { keepPreviousData, useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { fetchProduct } from "../api/api";
import { useState } from "react";

function Products() {

    const [page, setPage] = useState(1)

    const { data, isLoading, error, isError } = useQuery({
        queryKey: ["product", page],
        queryFn: () => fetchProduct(page),
        gcTime: 5000,
        // staleTime:6000,
        // refetchInterval: 2000,
        // refetchIntervalInBackground: true,
        placeholderData: keepPreviousData

    });

    if (isLoading) return <div>Loading...</div>;
    if (isError) return <div>Error: {error?.message}</div>;

    return (
        <section className="products">
            <h2>Our Collection</h2>

            <div className="product-grid">
                {data?.products?.map((item) => (
                    <div className="card" key={item.id}>
                        <img src={item.thumbnail} alt={item.title} />

                        <div className="card-content">
                            <h3>{item.title}</h3>
                            <p>{item.price}</p>

                            <button className="btn-small">Add To Cart</button>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "40px" }}>
                <button disabled={page === 1 ? true : false} style={{ background: "black", color: "white", border: "1px solid #000", padding: "10px 20px", cursor: "pointer" }} onClick={() => setPage((prev) => prev - 1)}>Prev</button>
                <h3 style={{ display: "flex", alignItems: "center" }}>{page}</h3>
                <button style={{ background: "black", color: "white", border: "1px solid #000", padding: "10px 20px", cursor: "pointer" }} onClick={() => setPage((prev) => prev + 1)}>Next</button>
            </div>
        </section>
    );
}

export default Products;