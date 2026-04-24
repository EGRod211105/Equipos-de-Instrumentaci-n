// Comprehensive list of measurement units
export const UNIT_OPTIONS = [
    // Temperature
    '°C', '°F', 'K', '°R',
    // Pressure
    'bar', 'mbar', 'psi', 'Pa', 'kPa', 'MPa', 'atm', 'mmHg', 'inHg', 'Torr', 'kgf/cm²',
    // Electrical
    'V', 'mV', 'kV', 'µV',
    'A', 'mA', 'µA', 'kA',
    'Ω', 'kΩ', 'MΩ', 'mΩ',
    'W', 'kW', 'MW', 'mW',
    'Hz', 'kHz', 'MHz', 'GHz',
    'F', 'µF', 'nF', 'pF',
    'H', 'mH', 'µH',
    // Weight / Mass
    'kg', 'g', 'mg', 'µg', 'lb', 'oz', 'ton',
    // Force / Torque
    'N', 'kN', 'Nm', 'lbf', 'lbf·ft',
    // Distance / Length
    'm', 'cm', 'mm', 'µm', 'nm', 'km', 'in', 'ft', 'yd', 'mi',
    // Area
    'm²', 'cm²', 'mm²', 'ft²', 'in²',
    // Volume / Capacity
    'L', 'mL', 'm³', 'cm³', 'gal', 'qt', 'pt', 'fl oz',
    // Flow Rate
    'L/min', 'L/h', 'm³/h', 'GPM', 'CFM',
    // Time
    's', 'ms', 'µs', 'ns', 'min', 'h', 'd',
    // Speed / Velocity
    'm/s', 'km/h', 'mph', 'RPM',
    // Quantity
    'unid', 'pza', 'caja', 'paq', 'docena',
    // Chemical / Concentration
    'pH', '%', 'ppm', 'ppb', 'M', 'mg/L',
    // Other
    'dB', 'dBm', 'cd', 'lm', 'lx'
].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));

export const calculateNextRevision = (lastDateString, intervalInput) => {
    if (!lastDateString || !intervalInput) return '';

    const lastDate = new Date(lastDateString);
    if (isNaN(lastDate.getTime())) return '';

    // Handle string inputs like "365 days", "365" or number inputs
    let daysToAdd = 0;

    if (typeof intervalInput === 'number') {
        daysToAdd = intervalInput;
    } else {
        // Assume input is string, take the first numeric part
        // If user enters just "365", parseInt works.
        // If user enters "365 días", parseInt works.
        const parts = intervalInput.toString().split(' ');
        const amount = parseInt(parts[0], 10);

        if (!isNaN(amount)) {
            daysToAdd = amount;
        } else {
            return '';
        }
    }

    const nextDate = new Date(lastDate);
    nextDate.setDate(nextDate.getDate() + daysToAdd);

    return nextDate.toISOString().split('T')[0];
};

export const formatDateForDisplay = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; // Return original if invalid
    // Use UTC methods to avoid timezone shifts if the input is YYYY-MM-DD
    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const year = date.getUTCFullYear();
    return `${day}/${month}/${year}`;
};
