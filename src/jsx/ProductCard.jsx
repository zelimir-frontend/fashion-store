function ProductCard({ product }) {
    return (
        <div className="product-card">
            <p className="product-title">{product.title}</p>
 
            <div className="price-row">
                <span className="price">${product.price}</span>
            </div>
 
            <button className="btn">Add to Cart</button>
 
            <hr/>
        </div>
    );
}