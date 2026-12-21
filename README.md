# MEVAK Nails Studio - Motor de turnos

Proyecto integrador (Módulo 2). Script en JavaScript que procesa solicitudes de turnos: valida los datos, controla la disponibilidad de la agenda y calcula el total a pagar.

## Estructura

```
├── mevak.js          # Flujo principal y escenarios de prueba
├── catalogo.js       # Servicios con precio y duración
├── validaciones.js   # Validación de los datos de la solicitud
└── README.md
```

## Cómo ejecutarlo

Requiere [Node.js](https://nodejs.org).

```bash
node mevak.js
```

## Reglas de negocio

1. **Validación:** nombre, teléfono (formato internacional), servicio del catálogo, precio y duración coherentes, fecha (AAAA-MM-DD, existente y no pasada), hora (HH:MM) y cupos. Si hay errores, se listan y no se factura.
2. **Disponibilidad:** el turno se autoriza solo si hay cupos y la agenda está abierta (`&&`).
3. **Descuento:** 20% si la clienta es VIP o ingresa el cupón `PROMO20` (`||`).
4. **Facturación:** precio con descuento + 21% de IVA.

## Catálogo

| Servicio       | Precio  | Duración |
|----------------|---------|----------|
| Semipermanente | $13.000 | 60 min   |
| Kapping        | $16.000 | 90 min   |
| Soft Gel       | $20.000 | 150 min  |

## Escenarios de prueba

- **A:** clienta estándar con cupo disponible
- **B:** clienta VIP con cupón
- **C:** sin disponibilidad en agenda
- **D:** datos inválidos

> **Nota:** la fecha del turno en `mevak.js` debe ser futura. Si pasó, la validación rechaza los escenarios A, B y C.