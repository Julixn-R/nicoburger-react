// Componente ProductCard
// Representa un producto individual del menú

function ProductCard({ producto }) {
  return (
    <div className="product-card">
      <h3>{producto.nombre}</h3>
      <p>Precio: ${producto.precio}</p>
      <button>Agregar al carrito</button>
    </div>
  );
}

export default ProductCard;
