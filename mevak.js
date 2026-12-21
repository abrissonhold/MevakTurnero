// =========================================================================
// PROYECTO INTEGRADOR - MÓDULO 2: MOTOR DE DATOS Y DECISIONES DE TURNOS
// Emprendimiento: MEVAK Nails Studio
// =========================================================================

const { validarSolicitud } = require("./validaciones");

// 1. DICCIONARIO DE DATOS Y CONFIGURACIÓN INICIAL
const NOMBRE_NEGOCIO = "MEVAK Nails Studio";
const IVA_PORCENTAJE = 0.21;
const CUPON_DESCUENTO = "PROMO20";

// Datos de la solicitud de reserva actual (Catálogo: Semipermanente $13000 | Kapping $16000 | Soft Gel $20000)
let nombreCliente = "Mariana Rossi";
let telefonoCliente = "+5491122334455";
let servicioSeleccionado = "Kapping";
let duracionMinutos = 90;
let precioBaseServicio = 16000;
let fechaTurno = "2026-12-28";
let horaTurno = "15:30";
let cuposDisponiblesDia = 5;
let agendaAbierta = true;
let esClienteVIP = true;
let codigoCuponIngresado = "PROMO20";

function procesarSolicitudTurno(
    cliente,
    telefono,
    servicio,
    duracion,
    precioBase,
    fecha,
    hora,
    cuposDia,
    estadoAgenda,
    vip,
    cupon,
) {
    console.log(`====================================================`);
    console.log(`BIENVENIDA A ${NOMBRE_NEGOCIO.toUpperCase()}`);
    console.log(`Procesando solicitud de turno para: ${cliente} (${telefono})`);
    console.log(`Fecha y hora solicitada: ${fecha} a las ${hora} hs`);
    console.log(`====================================================\n`);

    // VALIDACIÓN DE DATOS (antes de aplicar reglas de negocio)
    const errores = validarSolicitud(cliente, telefono, servicio, duracion, precioBase, fecha, hora, cuposDia);

    if (errores.length > 0) {
        console.log(`[DATOS INVÁLIDOS] La solicitud no puede procesarse:`);
        for (const error of errores) {
            console.log(`  - ${error}`);
        }
        console.log(`\nProceso finalizado sin emisión de cobro.\n`);
        return;
    }

    // 2. REGLA DE NEGOCIO 1: EVALUACIÓN DE DISPONIBILIDAD DE AGENDA (Operador &&)
    let reservaAutorizada = false;

    if (cuposDia > 0 && estadoAgenda === true) {
        reservaAutorizada = true;
        cuposDia--; // Descontamos un cupo por la reserva confirmada
        console.log(
            `[ÉXITO] Reserva autorizada. Cupos restantes para el día: ${cuposDia}`,
        );
    } else {
        console.log(
            `[RECHAZADO] No es posible reservar. Cupos agotados o agenda cerrada.`,
        );
    }

    // 3. REGLA DE NEGOCIO 2: CÁLCULO DE DESCUENTOS Y TARIFA FINAL (Operador ||)
    if (reservaAutorizada === true) {
        let porcentajeDescuento = 0;

        if (vip === true || cupon === CUPON_DESCUENTO) {
            porcentajeDescuento = 0.2;
            console.log(
                `[BENEFICIO] Se aplicó un 20% de descuento por categoría VIP o Cupón Válido.`,
            );
        } else {
            console.log(`[TARIFA ESTÁNDAR] No se registran descuentos aplicables.`);
        }

        // Cálculos matemáticos
        const montoDescuento = precioBase * porcentajeDescuento;
        const precioConDescuento = precioBase - montoDescuento;
        const montoIVA = precioConDescuento * IVA_PORCENTAJE;
        const precioFinalTotal = precioConDescuento + montoIVA;

        // Resumen de facturación con Template Literals
        console.log(`\n----------------------------------------------------`);
        console.log(`RESUMEN DE FACTURACIÓN DE TURNO - ${NOMBRE_NEGOCIO}`);
        console.log(`- Clienta: ${cliente}`);
        console.log(`- Servicio: ${servicio} (${duracion} min)`);
        console.log(`- Fecha y Hora: ${fecha} - ${hora} hs`);
        console.log(`- Precio Base: $${precioBase}`);
        console.log(`- Descuento Aplicado: -$${montoDescuento}`);
        console.log(`- IVA (21%): +$${montoIVA}`);
        console.log(`- TOTAL FINAL A PAGAR: $${precioFinalTotal}`);
        console.log(`----------------------------------------------------\n`);
    } else {
        console.log(`\nProceso finalizado sin emisión de cobro.\n`);
    }
}

// 4. EJECUCIÓN DE ESCENARIOS DE PRUEBA
console.log(">>> ESCENARIO A: CLIENTA ESTÁNDAR CON CUPO DISPONIBLE <<<");
nombreCliente = "Lucía Fernández";
servicioSeleccionado = "Semipermanente";
duracionMinutos = 60;
precioBaseServicio = 13000;
esClienteVIP = false;
codigoCuponIngresado = "";
cuposDisponiblesDia = 2;
procesarSolicitudTurno(
    nombreCliente,
    telefonoCliente,
    servicioSeleccionado,
    duracionMinutos,
    precioBaseServicio,
    fechaTurno,
    horaTurno,
    cuposDisponiblesDia,
    agendaAbierta,
    esClienteVIP,
    codigoCuponIngresado,
);

console.log(">>> ESCENARIO B: CLIENTA VIP CON CUPÓN DE DESCUENTO <<<");
nombreCliente = "Mariana Rossi";
servicioSeleccionado = "Soft Gel";
duracionMinutos = 150;
precioBaseServicio = 20000;
esClienteVIP = true;
codigoCuponIngresado = "PROMO20";
cuposDisponiblesDia = 5;
procesarSolicitudTurno(
    nombreCliente,
    telefonoCliente,
    servicioSeleccionado,
    duracionMinutos,
    precioBaseServicio,
    fechaTurno,
    horaTurno,
    cuposDisponiblesDia,
    agendaAbierta,
    esClienteVIP,
    codigoCuponIngresado,
);

console.log(">>> ESCENARIO C: SIN DISPONIBILIDAD EN AGENDA <<<");
nombreCliente = "Camila Gómez";
servicioSeleccionado = "Kapping";
duracionMinutos = 90;
precioBaseServicio = 16000;
esClienteVIP = false;
codigoCuponIngresado = "";
cuposDisponiblesDia = 0;
procesarSolicitudTurno(
    nombreCliente,
    telefonoCliente,
    servicioSeleccionado,
    duracionMinutos,
    precioBaseServicio,
    fechaTurno,
    horaTurno,
    cuposDisponiblesDia,
    agendaAbierta,
    esClienteVIP,
    codigoCuponIngresado,
);

console.log(">>> ESCENARIO D: DATOS INVÁLIDOS <<<");
procesarSolicitudTurno(
    "",
    "1122334455",
    "Esculpidas",
    90,
    16000,
    "2026-13-40",
    "25:99",
    -1,
    agendaAbierta,
    false,
    "",
);