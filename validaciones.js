const { CATALOGO } = require("./catalogo");

function validarSolicitud(cliente, telefono, servicio, duracion, precioBase, fecha, hora, cuposDia) {
    const errores = [];

    // Nombre
    if (typeof cliente !== "string" || cliente.trim().length < 2) {
        errores.push("El nombre de la clienta es obligatorio (mínimo 2 caracteres).");
    }

    // Teléfono: + y entre 10 y 15 dígitos
    if (!/^\+\d{10,15}$/.test(telefono)) {
        errores.push("El teléfono debe tener formato internacional, ej: +5491122334455.");
    }

    // Servicio, precio y duración coherentes con el catálogo
    const datosServicio = CATALOGO[servicio];
    if (!datosServicio) {
        errores.push(`El servicio "${servicio}" no existe en el catálogo.`);
    } else {
        if (precioBase !== datosServicio.precio) {
            errores.push(`El precio base de ${servicio} debe ser $${datosServicio.precio}.`);
        }
        if (duracion !== datosServicio.duracion) {
            errores.push(`La duración de ${servicio} debe ser ${datosServicio.duracion} min.`);
        }
    }

    // Fecha: formato AAAA-MM-DD, existente y no pasada
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        errores.push("La fecha debe tener formato AAAA-MM-DD.");
    } else {
        const [anio, mes, dia] = fecha.split("-").map(Number);
        const fechaTurnoDate = new Date(anio, mes - 1, dia);
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);

        const fechaInexistente =
            fechaTurnoDate.getMonth() !== mes - 1 || fechaTurnoDate.getDate() !== dia;

        if (fechaInexistente) {
            errores.push("La fecha ingresada no existe en el calendario.");
        } else if (fechaTurnoDate < hoy) {
            errores.push("No se pueden reservar turnos en fechas pasadas.");
        }
    }

    // Hora: formato HH:MM (24 hs)
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(hora)) {
        errores.push("La hora debe tener formato HH:MM (24 hs).");
    }

    // Cupos: entero >= 0
    if (!Number.isInteger(cuposDia) || cuposDia < 0) {
        errores.push("Los cupos disponibles deben ser un número entero mayor o igual a 0.");
    }

    return errores;
}

module.exports = { validarSolicitud };