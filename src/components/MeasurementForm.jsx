import { useState, useEffect } from 'react';
import './MeasurementForm.css';

const MeasurementForm = ({ onSave, selectedInstrument, currentUser }) => {
    const getTodayDate = () => {
        const today = new Date();
        return today.toISOString().split('T')[0];
    };

    const initialFormState = {
        date: getTodayDate(),
        scheduledDate: '',
        type: 'Calibración',
        standard: '',
        valueRef: '',
        resultLec: '',
        unit: '',
        status: 'Aprobado',
        performedBy: currentUser ? currentUser.name : ''
    };

    const [formData, setFormData] = useState(initialFormState);

    useEffect(() => {
        if (selectedInstrument) {
            let unitToSet = '';
            if (selectedInstrument.unit) {
                // If explicit unit is set in instrument details, use it
                unitToSet = selectedInstrument.unit;
            } else if (selectedInstrument.range) {
                // Fallback: Try to extract from range (assuming format "Min - Max Unit")
                const parts = selectedInstrument.range.trim().split(' ');
                if (parts.length > 0) {
                    // Provide a guess: usually the last part is the unit
                    unitToSet = parts[parts.length - 1];
                }
            }
            // If history exists, prefer the unit from the last record as it's more reliable
            if (selectedInstrument.history && selectedInstrument.history.length > 0) {
                unitToSet = selectedInstrument.history[0].unit || unitToSet;
            }

            setFormData(prev => ({
                ...prev,
                unit: unitToSet,
                scheduledDate: selectedInstrument.nextRevision || '',
                performedBy: currentUser ? currentUser.name : prev.performedBy
            }));
        }
    }, [selectedInstrument, currentUser]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newRecord = { ...formData };

        try {
            console.log('Guardando registro:', newRecord);

            if (onSave) {
                onSave(newRecord);
                alert('Registro guardado correctamente.'); // Explicit feedback
            }
        } catch (error) {
            console.error('Error al guardar:', error);
            alert('Ocurrió un error al guardar: ' + error.message);
        }

        // CLEAR FORM functionality
        // Resetting to initial state
        setFormData({
            ...initialFormState,
            date: getTodayDate(),
            scheduledDate: selectedInstrument?.nextRevision || '',
            standard: '',
            valueRef: '',
            resultLec: '',
            unit: '',
            status: 'Aprobado'
        });
    };

    return (
        <div className="card measurement-form-container">
            <div className="form-header">

                <h3>AGREGAR NUEVA MEDICIÓN</h3>
            </div>

            <form onSubmit={handleSubmit} className="measurement-form">
                {/* Date and Type stacked vertically */}
                <div className="form-row" style={{ gap: '15px' }}>
                    <div className="form-group">
                        <label>Fecha Programada</label>
                        <input
                            type="date"
                            name="scheduledDate"
                            value={formData.scheduledDate}
                            onChange={handleChange}
                            className="form-input readonly-input"
                            readOnly
                        />
                    </div>
                    <div className="form-group">
                        <label>Fecha de Revisión</label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            required
                            className="form-input"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label>Tipo</label>
                    <select name="type" value={formData.type} onChange={handleChange} className="form-input">
                        <option value="Calibración">Calibración</option>
                        <option value="Mantenimiento">Mantenimiento</option>
                        <option value="Verificación">Verificación</option>
                    </select>
                </div>

                <div className="form-row">
                    <div className="form-group full-width">
                        <label>Patrón Utilizado</label>
                        <input
                            type="text"
                            name="standard"
                            placeholder="e.g. Estándar 001"
                            value={formData.standard}
                            onChange={handleChange}
                            className="form-input"
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Valor (Ref)</label>
                        <input
                            type="number"
                            name="valueRef"
                            placeholder="0.00"
                            value={formData.valueRef}
                            onChange={handleChange}
                            required
                            className="form-input"
                        />
                    </div>
                    <div className="form-group">
                        <label style={{ whiteSpace: 'nowrap' }}>Resultado (Lec)</label>
                        <input
                            type="number"
                            name="resultLec"
                            placeholder="0.00"
                            value={formData.resultLec}
                            onChange={handleChange}
                            required
                            className="form-input"
                        />
                    </div>
                </div>

                <div className="form-row" style={{ gap: '10px' }}> {/* Reduced gap for Unit/Status */}
                    <div className="form-group">
                        <label>Unidad</label>
                        <input
                            type="text"
                            name="unit"
                            placeholder="mV, kg, etc"
                            value={formData.unit}
                            onChange={handleChange}
                            readOnly
                            className="form-input readonly-input"
                        />
                    </div>
                    <div className="form-group">
                        <label>Estado</label>
                        <select name="status" value={formData.status} onChange={handleChange} className="form-input">
                            <option value="Aprobado">Aprobado</option>
                            <option value="Rechazado">Rechazado</option>
                            <option value="Pendiente">Pendiente</option>
                        </select>
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group full-width">
                        <label>Realizado Por</label>
                        <input
                            type="text"
                            name="performedBy"
                            value={formData.performedBy}
                            onChange={handleChange}
                            readOnly
                            className="form-input readonly-input"
                        />
                    </div>
                </div>

                <button type="submit" className="submit-btn">
                    <span>✓</span> Confirmar y Guardar
                </button>
            </form>
        </div>
    );
};

export default MeasurementForm;
