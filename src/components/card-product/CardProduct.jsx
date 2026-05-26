import "./style.css"

export const CardProduct = ({ product }) => {
    return (
        <div className="card-product">
            <img src={product.image} alt={product.title} />
            <h2 className="product-title">{product.title}</h2>
            <p className="product-description">{product.description}</p>
            <p className="product-price">Price: ${product.price}</p>
        </div>
    )
}