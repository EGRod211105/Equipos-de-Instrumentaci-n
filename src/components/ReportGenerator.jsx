import { useState } from 'react';
import * as XLSX from 'xlsx';
import { formatDateForDisplay } from '../utils'; // Import helper
import './ReportGenerator.css';

const ReportGenerator = ({ instruments }) => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [selectedInstrumentId, setSelectedInstrumentId] = useState('all');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [selectedLocation, setSelectedLocation] = useState('all');

    // Remove duplicates for dropdowns
    const categories = [...new Set(instruments.map(i => i.category || 'Sin Categoría'))].sort();
    const locations = [...new Set(instruments.map(i => i.location || 'Sin Ubicación'))].sort();

    // --- Filtering Logic ---
    const getFilteredData = () => {
        // 1. Filter Instruments
        let targetInstruments = instruments;

        if (selectedInstrumentId !== 'all') {
            targetInstruments = targetInstruments.filter(i => i.id === selectedInstrumentId);
        }
        if (selectedCategory !== 'all') {
            targetInstruments = targetInstruments.filter(i => (i.category || 'Sin Categoría') === selectedCategory);
        }
        if (selectedLocation !== 'all') {
            targetInstruments = targetInstruments.filter(i => (i.location || 'Sin Ubicación') === selectedLocation);
        }

        // 2. Flatten Data (History records)
        let data = [];

        targetInstruments.forEach(inst => {
            inst.history.forEach(record => {
                // Filter by date if range provided
                if (startDate && record.date < startDate) return;
                if (endDate && record.date > endDate) return;

                data.push({
                    Instrumento_ID: inst.id,
                    Nombre: inst.name,
                    Categoría: inst.category,
                    Ubicación: inst.location,
                    // Marca: inst.brand, // Optional in table
                    // Modelo: inst.model, // Optional in table
                    Fecha: formatDateForDisplay(record.date),
                    Fecha_Programada: formatDateForDisplay(record.scheduledDate) || '-',
                    Tipo_Servicio: record.type,
                    // Patron_Usado: record.standard, // Optional
                    // Valor_Referencia: record.valueRef, // Optional
                    // Lectura: record.resultLec, // Optional
                    // Unidad: record.unit, // Optional
                    Resultado: record.status,
                    Realizado_Por: record.performedBy,
                    // Full object for excel
                    _full: {
                        Instrumento_ID: inst.id,
                        Nombre: inst.name,
                        Categoría: inst.category,
                        Ubicación: inst.location,
                        Marca: inst.brand,
                        Modelo: inst.model,
                        Serie: inst.serial,
                        Fecha: formatDateForDisplay(record.date),
                        Fecha_Programada: formatDateForDisplay(record.scheduledDate) || '-',
                        Tipo_Servicio: record.type,
                        Patron_Usado: record.standard,
                        Valor_Referencia: record.valueRef,
                        Lectura: record.resultLec,
                        Unidad: record.unit,
                        Resultado: record.status,
                        Realizado_Por: record.performedBy
                    }
                });
            });
        });
        return data.sort((a, b) => new Date(b.Fecha) - new Date(a.Fecha)); // Sort by date desc
    };

    const filteredData = getFilteredData();

    const handleExport = () => {
        if (filteredData.length === 0) {
            alert('No se encontraron datos para los filtros seleccionados.');
            return;
        }

        const excelData = filteredData.map(d => d._full);
        const ws = XLSX.utils.json_to_sheet(excelData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Reporte");
        const dateStr = new Date().toISOString().split('T')[0];
        XLSX.writeFile(wb, `Reporte_Instrumentos_${dateStr}.xlsx`);
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="report-container">
            <h2 className="no-print">Generar Reporte</h2>

            {/* Filter Section - Hidden on Print */}
            <div className="filters-card no-print">
                <div className="filter-row">
                    <div className="filter-group">
                        <label>Fecha Inicio:</label>
                        <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                    </div>
                    <div className="filter-group">
                        <label>Fecha Fin:</label>
                        <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                    </div>
                </div>

                <div className="filter-row">
                    <div className="filter-group">
                        <label>Categoría:</label>
                        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                            <option value="all">-- Todas --</option>
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                    <div className="filter-group">
                        <label>Ubicación:</label>
                        <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)}>
                            <option value="all">-- Todas --</option>
                            {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
                        </select>
                    </div>
                </div>

                <div className="filter-group full-width-filter">
                    <label>Instrumento (Específico):</label>
                    <select value={selectedInstrumentId} onChange={(e) => setSelectedInstrumentId(e.target.value)}>
                        <option value="all">-- Todos los Instrumentos --</option>
                        {instruments.map(inst => (
                            <option key={inst.id} value={inst.id}>{inst.id} - {inst.name}</option>
                        ))}
                    </select>
                </div>

                <div className="report-actions">
                    <button onClick={handleExport} className="export-btn">
                        📊 Exportar a Excel
                    </button>
                    <button onClick={handlePrint} className="print-btn">
                        🖨️ Imprimir
                    </button>
                </div>
            </div>

            {/* Preview Table - Visible on Screen and Print */}
            <div className="report-preview">
                <h3 className="print-only">Reporte de Instrumentos</h3>
                <p className="no-print table-intro">Vista previa ({filteredData.length} registros):</p>

                <div className="table-responsive">
                    <table className="report-table">
                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Fecha Prog.</th>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Servicio</th>
                                <th>Resultado</th>
                                <th>Realizado Por</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.length > 0 ? filteredData.map((row, idx) => (
                                <tr key={idx}>
                                    <td>{row.Fecha}</td>
                                    <td>{row.Fecha_Programada}</td>
                                    <td>{row.Instrumento_ID}</td>
                                    <td>{row.Nombre}</td>
                                    <td>{row.Tipo_Servicio}</td>
                                    <td>
                                        <span className={`status-badge ${row.Resultado === 'Aprobado' ? 'pass' : 'fail'}`}>
                                            {row.Resultado}
                                        </span>
                                    </td>
                                    <td>{row.Realizado_Por}</td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="6" className="empty-cell">No hay datos que coincidan con los filtros.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ReportGenerator;
