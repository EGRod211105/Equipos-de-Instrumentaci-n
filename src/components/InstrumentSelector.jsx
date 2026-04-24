import React, { useState } from 'react';
import './InstrumentSelector.css';
import Modal from './Modal';

const InstrumentSelector = ({ instruments, selectedId, onSelect, onAdd, onEdit }) => {
    const [showExpiringModal, setShowExpiringModal] = useState(false);

    // Logic to find instruments expiring in <= 3 days
    const expiringInstruments = instruments.filter(inst => {
        if (!inst.nextRevision) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const nextDate = new Date(inst.nextRevision);
        nextDate.setHours(0, 0, 0, 0);

        const diffTime = nextDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        return diffDays <= 3 && diffDays >= 0; // Expiring soon or today
    });

    const alertCount = expiringInstruments.length;

    const handleAlertClick = () => {
        if (alertCount > 0) {
            setShowExpiringModal(true);
        }
    };

    const handleSelectExpiring = (id) => {
        onSelect(id);
        setShowExpiringModal(false);
    };

    return (
        <div className="selector-wrapper">
            <div className="card selector-card">
                <h3>Selección de Equipo</h3>
                <div className="selector-content">
                    <div className="input-group">
                        <label htmlFor="instrument-select">Seleccionar Equipo:</label>
                        <select
                            id="instrument-select"
                            value={selectedId}
                            onChange={(e) => onSelect(e.target.value)}
                            className="instrument-select full-width"
                        >
                            <option value="">-- Seleccionar --</option>
                            {instruments.map(inst => (
                                <option key={inst.id} value={inst.id}>
                                    {inst.id}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="action-buttons">
                        <button
                            className="action-btn edit-btn"
                            disabled={!selectedId}
                            title="Editar Instrumento"
                            onClick={onEdit}
                        >
                            <span className="icon">✎</span>
                            <span className="btn-text">Editar</span>
                        </button>
                        <button
                            className="action-btn add-btn"
                            title="Agregar Nuevo Instrumento"
                            onClick={onAdd}
                        >
                            <span className="icon">＋</span>
                            <span className="btn-text">Nuevo</span>
                        </button>
                    </div>
                </div>
            </div>

            {alertCount > 0 ? (
                <div className="expiration-alert warning clickable" onClick={handleAlertClick} title="Ver equipos por vencer">
                    <span className="alert-icon">⚠️</span>
                    <span className="alert-text">
                        {alertCount} {alertCount === 1 ? 'equipo próximo' : 'equipos próximos'} a vencer (≤ 3 días)
                    </span>
                    <span className="alert-arrow">➔</span>
                </div>
            ) : (
                <div className="expiration-alert success">
                    <span className="alert-icon">✅</span>
                    <span className="alert-text">Todos los equipos están al día</span>
                </div>
            )}

            {/* Expiring Instruments List Modal */}
            <Modal
                isOpen={showExpiringModal}
                onClose={() => setShowExpiringModal(false)}
                title="Equipos Próximos a Vencer"
            >
                <div className="expiring-list">
                    <p className="expiring-list-intro">Los siguientes equipos requieren revisión inmediata:</p>
                    <ul className="expiring-items">
                        {expiringInstruments.map(inst => (
                            <li key={inst.id} className="expiring-item" onClick={() => handleSelectExpiring(inst.id)}>
                                <div className="expiring-item-content">
                                    <span className="expiring-id"><strong>Código:</strong> {inst.id}</span>
                                    <span className="expiring-divider">|</span>
                                    <span className="expiring-date"><strong>Vence:</strong> {inst.nextRevision}</span>
                                </div>
                                <div className="expiring-name">{inst.name}</div>
                            </li>
                        ))}
                    </ul>
                </div>
            </Modal>
        </div>
    );
};

export default InstrumentSelector;
