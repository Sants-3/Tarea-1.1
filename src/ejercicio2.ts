interface Usuario {
    nombre: string;
    edad: number;
    email?: string;
}

const usuario1: Usuario = {
    nombre: "Pepe",
    edad: 25,
    email: "pepe@unah.hn"
}

const imprimirUsuario = (usuario: Usuario): void => {
    console.log("Datos del usuario");
    console.log("Nombre: " + usuario.nombre);
    console.log("Edad: " + usuario.edad);
    if (usuario.email){
        console.log("Email: " +usuario.email);
    }

}

imprimirUsuario(usuario1);