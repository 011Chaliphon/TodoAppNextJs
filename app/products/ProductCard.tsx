interface ProductProps {
    product : {
        id : number,
        title : string,
        price : number,
        image : string
    }
}

const ProductCard = ({product} : ProductProps) => {
  return (
    <>
        <div className="flex justify-between border-2 border-t-gray-400 my-4 mr-2 w-50 h-60">
            
        <div>
            <h2>{product.title}</h2>
            <p>{product.price}</p>
            <button className="text-sm px-2 py-1 bg-green-500 text-white rounded">add to cart</button>
        </div>
        </div>
    </>
  )
}
export default ProductCard