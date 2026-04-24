import React from 'react';
import * as XLSX from 'xlsx';
import { formatDateForDisplay } from '../utils';
import './HistoryTable.css';

const HistoryTable = ({ history, instrumentId, instrumentName }) => {

    // Helper to calculate difference (Result - Value)
    const calculateDifference = (valRef, valLec) => {
        const numRef = parseFloat(valRef);
        const numLec = parseFloat(valLec);
        if (isNaN(numRef) || isNaN(numLec)) return '-';
        return (numLec - numRef).toFixed(2);
    };

    const handleExport = () => {
        if (!history || history.length === 0) return;

        // Add Instrument ID and Calculated Difference to each record
        const exportData = history.map(record => {
            const diff = calculateDifference(record.valueRef, record.resultLec);
            return {
                "Instrumento ID": instrumentId,
                "Instrumento Nombre": instrumentName,
                ...record,
                "Diferencia": diff
            };
        });

        const ws = XLSX.utils.json_to_sheet(exportData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Historial");
        const dateStr = new Date().toISOString().split('T')[0];
        // Include ID in filename
        XLSX.writeFile(wb, `Historial_${instrumentId || 'Instrumento'}_${dateStr}.xlsx`);
    };

    const handlePrint = () => {
        window.print();
    };

    if (!history || history.length === 0) {
        return (
            <div className="history-section empty">
                <p>No hay registros históricos para este instrumento.</p>
            </div>
        );
    }

    return (
        <div className="history-section">
            <div className="history-header">
                <div className="header-title-group">
                    <h3>Historial de Mediciones y Calibraciones</h3>
                    <p className="print-only instrument-info">
                        <strong>Instrumento:</strong> {instrumentId} - {instrumentName}
                    </p>
                </div>
                <div className="history-actions no-print">
                    <button onClick={handleExport} className="icon-btn export" title="Exportar a Excel">
                        📊 Exportar
                    </button>
                    <button onClick={handlePrint} className="icon-btn print" title="Imprimir">
                        🖨️ Imprimir
                    </button>
                </div>
            </div>
            <div className="table-responsive">
                <table className="history-table">
                    <thead>
                        <tr>
                            <th>Fecha Prog.</th>
                            <th>Fecha Real.</th>
                            <th>Tipo</th>
                            <th>Patrón</th>
                            <th>Valor (Ref)</th>
                            <th>Resultado (Lec)</th>
                            <th>Diferencia</th>
                            <th>Unidad</th>
                            <th>Estado</th>
                            <th>Realizado Por</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((record, index) => (
                            <tr key={index}>
                                <td>{formatDateForDisplay(record.scheduledDate) || '-'}</td>
                                <td>{formatDateForDisplay(record.date)}</td>
                                <td>{record.type}</td>
                                <td>{record.standard}</td>
                                <td>{record.valueRef}</td>
                                <td>{record.resultLec}</td>
                                <td style={{ fontWeight: 'bold', color: calculateDifference(record.valueRef, record.resultLec) !== '0.00' ? '#d97706' : '#059669' }}>
                                    {calculateDifference(record.valueRef, record.resultLec)}
                                </td>
                                <td>{record.unit}</td>
                                <td>
                                    <span className={`status-pill ${record.status.toLowerCase()}`}>
                                        {record.status}
                                    </span>
                                </td>
                                <td>{record.performedBy}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default HistoryTable;
