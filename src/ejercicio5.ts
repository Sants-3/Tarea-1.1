enum DiaSemana {
    Lunes,
    Martes,
    Miercoles,
    Jueves,
    Viernes,
    Sabado,
    Domingo
}

const esFinDeSemana = (dia: DiaSemana): boolean => {

    switch(dia) {
        case DiaSemana.Lunes: return false;
        case DiaSemana.Martes: return false;
        case DiaSemana.Miercoles: return false;
        case DiaSemana.Jueves: return false;
        case DiaSemana.Viernes: return false;
        case DiaSemana.Sabado: return true;
        case DiaSemana.Domingo: return true;
        default: return false;
    }
}

console.log(esFinDeSemana(DiaSemana.Martes));
console.log(esFinDeSemana(DiaSemana.Sabado));