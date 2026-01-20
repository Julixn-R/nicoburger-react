// Componente Menu
// Muestra el menú de productos de NicoBurger

import ProductCard from "./ProductCard";

function Menu() {
  const productos = [
    { id: 1, nombre: "Hamburguesa Clásica", precio: 12000 },
    { id: 2, nombre: "Combo Burger", precio: 18000 },
    { id: 3, nombre: "Papas + Gaseosa", precio: 8000 }
  ];

  return (
    <section>
      <h2>Menú NicoBurger</h2>

      {productos.map((producto) => (
        <ProductCard key={producto.id} producto={producto} />
      ))}
    </section>
  );
}

export default Menu;
