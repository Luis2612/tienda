function calcularTotalCarrito(productos) {
  return productos.reduce((total, producto) => total + producto.calcularTotal(), 0);
}

module.exports = {
  calcularTotalCarrito
};
