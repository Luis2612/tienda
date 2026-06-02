class Usuario {
  constructor(nombre, email, rol = 'cliente') {
    this.nombre = nombre;
    this.email = email;
    this.rol = rol;
    this.activo = true;
  }

  saludo() {
    return `Hola, mi nombre es ${this.nombre} y mi rol es ${this.rol}.`;
  }

  desactivar() {
    this.activo = false;
    return `La cuenta de ${this.nombre} ha sido desactivada.`;
  }

  resumen() {
    const estado = this.activo ? 'activa' : 'inactiva';
    return `Nombre: ${this.nombre} | Email: ${this.email} | Rol: ${this.rol} | Estado: ${estado}`;
  }
}

class UsuarioVIP extends Usuario {
  constructor(nombre, email, membresia) {
    super(nombre, email, 'cliente VIP');
    this.membresia = membresia;
  }

  saludo() {
    return `${super.saludo()} Mi membresía es de nivel ${this.membresia}.`;
  }

  beneficios() {
    return `Como miembro VIP (${this.membresia}) tienes envíos gratis y un 10% adicional de descuento en productos físicos.`;
  }
}

module.exports = {
  Usuario,
  UsuarioVIP
};
