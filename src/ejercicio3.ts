const repetirNombre = (nombre: string, veces:number): string[] => {
    const resultado = [];
    for (let i = 0; i < veces; i++) {
        if( veces > 0){
            resultado.push(nombre);
        }
    }

    return resultado;
    
    //return Array(veces).fill(nombre); una forma mas resumida
    // pero se necesita validar que sea mayor a 0
}

console.log(repetirNombre("Pedro", 5));