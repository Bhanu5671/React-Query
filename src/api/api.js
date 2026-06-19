const fetchProduct = async (page) => {
    const res = await fetch(`https://dummyjson.com/products?skip=${(page * 10) - 10}&limit=12`);
    return await res.json()
}

const fetchUser = async ({pageParam=1}) => {
    const res = await fetch(`https://dummyjson.com/users?limit=10&skip=${(pageParam * 10) - 10}`);
    return await res.json()
}

export { fetchProduct, fetchUser }