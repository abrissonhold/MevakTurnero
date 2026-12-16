// Datos de entrada de la solicitud de turno
const nombreCliente = "Valentina Gómez";
const servicioSeleccionado = "Kapping gel";
let fechaTurno = "2026-12-20";
let horaTurno = "15:30";

let cupoDisponible = 2;
let seniaPagada = true;
let estadoTurno = "disponible";

if (cupoDisponible > 0) {
    if (seniaPagada) {
        estadoTurno = "confirmado";
        cupoDisponible = cupoDisponible - 1;
        console.log(
            `Turno ${estadoTurno} para ${nombreCliente} (${servicioSeleccionado}) el ${fechaTurno} a las ${horaTurno}.`,
        );
    } else {
        estadoTurno = "pendiente";
        console.log(
            `Turno ${estadoTurno} para ${nombreCliente}. Aboná la seña para confirmar tu horario.`,
        );
    }
} else {
    estadoTurno = "no disponible";
    console.log("Horario no disponible. Seleccione otra fecha u horario.");
}
