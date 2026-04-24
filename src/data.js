export const instruments = [
    {
        id: 'CORVI-M-001',
        name: 'Multímetro Digital',
        category: 'Eléctrico',
        brand: 'Fluke',
        manufacturer: 'Fluke Corp',
        method: 'Comparación Directa',
        precision: '0.05%',
        permissibleError: '0.1 V',
        class: 'Digital',
        range: '0 - 1000 V',
        unit: 'V',
        location: 'Laboratorio Principal',
        status: 'Activo',
        revisionInterval: '365',
        nextRevision: '2026-01-24',
        history: [
            { date: '2025-06-15', type: 'Calibración', standard: 'Fluke 5500A', valueRef: '10.00', resultLec: '10.01', unit: 'V', status: 'Aprobado', performedBy: 'Juan Pérez' },
            { date: '2024-06-12', type: 'Calibración', standard: 'Fluke 5500A', valueRef: '10.00', resultLec: '9.99', unit: 'V', status: 'Aprobado', performedBy: 'Maria Gomez' }
        ]
    },
    {
        id: 'CORVI-P-002',
        name: 'Manómetro Digital',
        brand: 'Wika',
        manufacturer: 'Wika',
        method: 'Comparación de Presión',
        precision: '0.1%',
        permissibleError: '0.5 bar',
        class: 'Industrial',
        range: '0 - 100 bar',
        unit: 'bar',
        location: 'Planta de Procesos',
        status: 'Activo',
        revisionInterval: '180',
        nextRevision: '2026-03-20',
        history: [
            { date: '2025-03-20', type: 'Verificación', standard: 'Balanza de Pagos', valueRef: '50.0', resultLec: '50.1', unit: 'bar', status: 'Aprobado', performedBy: 'Erany González' }
        ]
    },
    {
        id: 'CORVI-C-003',
        name: 'Calibrador de Procesos',
        brand: 'Fluke',
        manufacturer: 'Fluke Corp',
        method: 'Generación',
        precision: '0.02%',
        permissibleError: '0.01 mA',
        class: 'Patrón',
        range: '0 - 24 mA',
        unit: 'mA',
        location: 'Taller de Instrumentación',
        status: 'Inactivo',
        revisionInterval: '365',
        nextRevision: '2026-08-10',
        history: []
    }
];

export const users = [
    { username: 'superadmin', password: '123', name: 'Super Administrador', role: 'superadmin' },
    { username: 'admin', password: '123', name: 'Administrador', role: 'admin' },
    { username: 'erany.gonzalez@corripio.com.do', password: '051121', name: 'Erany González', role: 'superadmin' },
    { username: 'jperez', password: '123', name: 'Juan Pérez', role: 'user' }
];
