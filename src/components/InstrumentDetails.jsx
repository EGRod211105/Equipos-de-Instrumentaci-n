import React from 'react';
import { formatDateForDisplay } from '../utils'; // Import helper
import './InstrumentDetails.css';

const InstrumentDetails = ({ instrument }) => {
    if (!instrument) {
        return (
            <div className="card details-card empty">
                <p>Seleccione un instrumento para ver sus detalles.</p>
            </div>
        );
    }

    return (
        <div className="card details-card">
            <div className="details-header">
                <h3>Detalles del Equipo</h3>
                <span className={`status-badge ${instrument.status === 'Inactivo' ? 'inactive' : 'active'}`} title="Estado">
                    {instrument.status || 'Activo'}
                </span>
            </div>
            <div className="details-grid">
                <div className="detail-item">
                    <label>Tipo:</label>
                    <span>{instrument.name}</span>
                </div>
                <div className="detail-item">
                    <label>Categoría:</label>
                    <span>{instrument.category || 'N/A'}</span>
                </div>
                <div className="detail-item">
                    <label>Método Utilizado:</label>
                    <span>{instrument.method || 'N/A'}</span>
                </div>
                <div className="detail-item">
                    <label>Precisión:</label>
                    <span>{instrument.precision || 'N/A'}</span>
                </div>
                <div className="detail-item">
                    <label>Error Permisible:</label>
                    <span>{instrument.permissibleError || 'N/A'}</span>
                </div>
                <div className="detail-item">
                    <label>Clase:</label>
                    <span>{instrument.class || 'N/A'}</span>
                </div>
                <div className="detail-item">
                    <label>Rango:</label>
                    <span>{instrument.range}</span>
                </div>
                <div className="detail-item">
                    <label>Unidad:</label>
                    <span>{instrument.unit || 'N/A'}</span>
                </div>
                <div className="detail-item">
                    <label>Ubicación:</label>
                    <span>{instrument.location}</span>
                </div>
                <div className="detail-item">
                    <label>Intervalo de Revisión (Días):</label>
                    <span>{instrument.revisionInterval || 'N/A'}</span>
                </div>
                <div className="detail-item highlight">
                    <label>Próxima Revisión:</label>
                    <span>{formatDateForDisplay(instrument.nextRevision)}</span>
                </div>
            </div>
        </div>
    );
};

export default InstrumentDetails;
