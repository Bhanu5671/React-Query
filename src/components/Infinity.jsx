import { keepPreviousData, useInfiniteQuery, useQuery } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react'
import { fetchProduct, fetchUser } from '../api/api';
import { useInView } from 'react-intersection-observer';

export default function Infinity() {

    const { data, hasNextPage, fetchNextPage, isFetchingNextPage } = useInfiniteQuery({
        queryKey: ["users"],
        queryFn: fetchUser,
        getNextPageParam: (lastPage, allPages) => {
            console.log(lastPage.users.length);
            console.log(allPages.length)
            return lastPage.users.length === 10 ? allPages.length + 1 : undefined
        }
    })

    // const handleScroll = () => {
    //     const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;

    //     if (bottom && hasNextPage) {
    //         fetchNextPage()
    //     }
    // }

    const { ref, inView } = useInView({
        threshold: 1
    })


    // useEffect(() => {
    //     window.addEventListener("scroll", handleScroll);

    //     return () => window.removeEventListener('scroll', handleScroll)
    // }, [hasNextPage])

    useEffect(() => {
        if (inView && hasNextPage) {
            fetchNextPage()
        }
    }, [inView, hasNextPage])

    // if (isLoading) return <div>Loading...</div>;
    // if (isError) return <div>Error: {error?.message}</div>;


    return (
        <section className="products">
            <h2>Our Collection</h2>

            <div className="product-grid">
                {data?.pages?.map((page, index) => (
                    <div key={index} className="users-grid">
                        {page.users.map((user) => (
                            <div className="user-card" key={user.id}>
                                <div className="user-image-wrapper">
                                    <img
                                        src={user.image}
                                        alt={user.username}
                                        className="user-image"
                                    />
                                </div>

                                <div className="user-info">
                                    <h3 className="user-name">{user.username}</h3>

                                    <div className="user-meta">
                                        <span className="user-age">{user.age} Years</span>
                                    </div>

                                    <button className="view-profile-btn">
                                        View Profile
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
            <div ref={ref}>{
                isFetchingNextPage ? "Loading more..." : hasNextPage ? "Scroll Down" : "no user found"
            }</div>
        </section>
    )
}
