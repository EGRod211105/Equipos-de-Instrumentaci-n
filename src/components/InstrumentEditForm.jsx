import { useState, useEffect } from 'react';
import './InstrumentEditForm.css';
import { calculateNextRevision, UNIT_OPTIONS } from '../utils';

const InstrumentEditForm = ({ initialData, onSubmit, onDelete, onCancel }) => {
    // ... (existing code)

    // Scroll down to buttons footer
    <div className="form-actions-footer">
        {initialData && (
            <button type="button" className="btn-delete" onClick={() => onDelete(initialData.id)}>
                Eliminar Equipo
            </button>
        )}
        <div className="right-actions">
            <button type="button" className="btn-cancel" onClick={onCancel}>Cancelar</button>
            <button type="submit" className="btn-submit">
                {initialData ? 'Guardar Cambios' : 'Crear Instrumento'}
            </button>
        </div>
    </div>
    // Default empty state for new instrument
    const defaultState = {
        id: '',
        name: '',
        brand: '',
        manufacturer: '',
        method: '',
        precision: '',
        permissibleError: '',
        class: '',
        range: '',
        unit: '',
        location: '',
        status: 'Activo',

        revisionInterval: '',
        nextRevision: '',
        category: '',
        history: []
    };

    const [formData, setFormData] = useState(defaultState);

    // Load initial data if editing
    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData(defaultState);
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => {
            const newData = { ...prev, [name]: value };

            // Auto-calculate nextRevision if interval changes
            if (name === 'revisionInterval') {
                const lastDate = prev.history && prev.history.length > 0 ? prev.history[0].date : null;
                if (lastDate) {
                    const nextDate = calculateNextRevision(lastDate, value);
                    if (nextDate) {
                        newData.nextRevision = nextDate;
                    }
                }
            }
            return newData;
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Validation could go here
        if (!formData.id || !formData.name) {
            alert('El ID y el Nombre son obligatorios.');
            return;
        }
        onSubmit(formData);
    };

    return (
        <form className="instrument-form" onSubmit={handleSubmit}>
            <div className="form-grid">
                <div className="form-group full-width">
                    <label>Código (ID)</label>
                    <input
                        type="text"
                        name="id"
                        value={formData.id}
                        onChange={handleChange}
                        disabled={!!initialData} // Cannot edit ID of existing
                        placeholder="ej. CORVI-M-001"
                        className="modern-input"
                    />
                </div>

                {/* Common Fields */}
                <div className="form-group">
                    <label>Tipo (Nombre)</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} className="modern-input" />
                </div>
                <div className="form-group">
                    <label>Categoría</label>
                    <input type="text" name="category" value={formData.category} onChange={handleChange} className="modern-input" />
                </div>
                <div className="form-group">
                    <label>Marca</label>
                    <input type="text" name="brand" value={formData.brand} onChange={handleChange} className="modern-input" />
                </div>
                <div className="form-group">
                    <label>Método Utilizado</label>
                    <input type="text" name="method" value={formData.method} onChange={handleChange} className="modern-input" />
                </div>
                <div className="form-group">
                    <label>Precisión</label>
                    <input type="text" name="precision" value={formData.precision} onChange={handleChange} className="modern-input" />
                </div>
                <div className="form-group">
                    <label>Error Permisible</label>
                    <input type="text" name="permissibleError" value={formData.permissibleError} onChange={handleChange} className="modern-input" />
                </div>
                <div className="form-group">
                    <label>Clase</label>
                    <input type="text" name="class" value={formData.class} onChange={handleChange} className="modern-input" />
                </div>
                <div className="form-group">
                    <label>Fabricante</label>
                    <input type="text" name="manufacturer" value={formData.manufacturer} onChange={handleChange} className="modern-input" />
                </div>
                <div className="form-group">
                    <label>Rango</label>
                    <input type="text" name="range" value={formData.range} onChange={handleChange} className="modern-input" />
                </div>
                <div className="form-group">
                    <label>Unidad de Medida</label>
                    <select
                        name="unit"
                        value={formData.unit}
                        onChange={handleChange}
                        className="modern-input"
                    >
                        <option value="">-- Seleccionar --</option>
                        {UNIT_OPTIONS.map(u => (
                            <option key={u} value={u}>{u}</option>
                        ))}
                    </select>
                </div>
                <div className="form-group">
                    <label>Ubicación</label>
                    <input type="text" name="location" value={formData.location} onChange={handleChange} className="modern-input" />
                </div>
                <div className="form-group">
                    <label>Estado</label>
                    <select name="status" value={formData.status} onChange={handleChange} className="modern-input">
                        <option value="Activo">Activo</option>
                        <option value="Inactivo">Inactivo</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Intervalo de Revisión (Días)</label>
                    <input type="number" name="revisionInterval" value={formData.revisionInterval} onChange={handleChange} className="modern-input" placeholder="ej. 365" />
                </div>

            </div>

            <div className="form-actions-footer">
                {initialData && (
                    <button type="button" className="btn-delete" onClick={() => onDelete(initialData.id)}>
                        Eliminar
                    </button>
                )}
                <div className="footer-right">
                    <button type="button" className="btn-cancel" onClick={onCancel}>Cancelar</button>
                    <button type="submit" className="btn-submit">
                        {initialData ? 'Guardar Cambios' : 'Crear Instrumento'}
                    </button>
                </div>
            </div>
        </form>
    );
};

export default InstrumentEditForm;
