/**
 * Utilidades para cálculo de fechas y días hábiles.
 */

/**
 * Suma N días hábiles a una fecha dada, omitiendo Sábados (6) y Domingos (0).
 * @param {Date|string} startDate 
 * @param {number} daysToAdd 
 * @returns {string} Fecha formateada en ISO
 */
export function addBusinessDays(startDate, daysToAdd) {
    const date = new Date(startDate);
    let added = 0;
    
    while (added < daysToAdd) {
        date.setDate(date.getDate() + 1);
        const dayOfWeek = date.getDay();
        // 0 = Domingo, 6 = Sábado
        if (dayOfWeek !== 0 && dayOfWeek !== 6) {
            added++;
        }
    }
    
    return date.toISOString();
}

/**
 * Calcula la estructura de hitos logísticos (Milestones) para una orden.
 * - REVISADO: Momento de la compra.
 * - EMPACADO: +1 día hábil.
 * - ENVIADO: +2 días hábiles.
 * - ENTREGADO: +5 días hábiles.
 * @param {Date|string} createdAt 
 */
export function calculateOrderMilestones(createdAt = new Date()) {
    const baseDate = new Date(createdAt);
    return {
        revisado: baseDate.toISOString(),
        empacado: addBusinessDays(baseDate, 1),
        enviado: addBusinessDays(baseDate, 2),
        entregado: addBusinessDays(baseDate, 5)
    };
}
