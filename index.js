const { Usuario, UsuarioVIP } = require('./usuario');
const { Producto, ProductoDigital } = require('./producto');
const { calcularTotalCarrito } = require('./utilidades');

const cliente = new Usuario('Andrés Mendoza', 'andres@correo.com');
const admin = new Usuario('Laura Ospina', 'laura@correo.com', 'administrador');
const vip = new UsuarioVIP('Sofía Castro', 'sofia@correo.com', 'Platinum');


const zapato = new Producto('Zapatillas Running', 220000, 'Deportes');
const libreta = new Producto('Libreta de Cuero', 35000, 'Papelería');
const antivirus = new ProductoDigital('Antivirus Pro 2026', 95000, 'anual');
const ebook = new ProductoDigital('Ebook: Patrones de Diseño en JS', 29000, 'de por vida');

console.log('Gestión de Usuarios');
console.log(cliente.desactivar());
console.log(cliente.resumen());
console.log();


console.log('Aplicar Descuento');
const descuento = 20;
const precioConDescuento = zapato.aplicarDescuento(descuento);
console.log(`Producto: ${zapato.nombre}`);
console.log(`Precio original: $${zapato.precio}`);
console.log(`Precio con ${descuento}% de descuento: $${precioConDescuento}`);
console.log(`Precio original intacto: $${zapato.precio}`);
console.log();

console.log('Tarjetas de Productos');
const listaProductos = [zapato, libreta, antivirus, ebook];
for (const prod of listaProductos) {
  console.log(prod.tarjeta());
}
console.log();


console.log('Resúmenes de Usuarios');
const listaUsuarios = [cliente, admin, vip];
for (const usr of listaUsuarios) {
  console.log(usr.resumen());
}
console.log();


console.log('Reto Adicional: Carrito de Compras');
const carrito = [zapato, libreta, ebook];
const total = calcularTotalCarrito(carrito);
console.log(`Productos seleccionados: ${zapato.nombre}, ${libreta.nombre}, ${ebook.nombre}`);
console.log(`Total acumulado (con IVA aplicable): $${total.toFixed(2)}`);
