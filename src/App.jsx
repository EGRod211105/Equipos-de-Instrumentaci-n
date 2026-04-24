import { useState, useEffect } from 'react';
import './App.css';
import './components/SharedStyles.css';
import InstrumentSelector from './components/InstrumentSelector';
import InstrumentDetails from './components/InstrumentDetails';
import MeasurementForm from './components/MeasurementForm';
import HistoryTable from './components/HistoryTable';
import Login from './components/Login';
import UserManagement from './components/UserManagement';
import ReportGenerator from './components/ReportGenerator';
import Modal from './components/Modal';
import InstrumentEditForm from './components/InstrumentEditForm';
import { instruments as initialInstruments, users as initialUsers } from './data';
import { calculateNextRevision } from './utils';

function App() {
    // --- Persistence Handlers ---
    const loadFromStorage = (key, initialValue) => {
        try {
            const stored = localStorage.getItem(key);
            return stored ? JSON.parse(stored) : initialValue;
        } catch (error) {
            console.error(`Error loading ${key} from storage:`, error);
            return initialValue;
        }
    };

    // Data State (Initialize from Storage)
    const [instruments, setInstruments] = useState(() => loadFromStorage('instruments_db', initialInstruments));
    const [users, setUsers] = useState(() => loadFromStorage('users_db', initialUsers));

    // Persistence Effects
    useEffect(() => {
        localStorage.setItem('instruments_db', JSON.stringify(instruments));
    }, [instruments]);

    useEffect(() => {
        localStorage.setItem('users_db', JSON.stringify(users));
    }, [users]);

    // UI/Auth State
    const [currentUser, setCurrentUser] = useState(null);
    const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' | 'users' | 'reports'
    const [showConfigMenu, setShowConfigMenu] = useState(false); // Config dropdown state

    // Dashboard selection state
    const [selectedId, setSelectedId] = useState('');
    const [selectedInstrument, setSelectedInstrument] = useState(null);

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add'); // 'add' | 'edit'
    const [editingInstrumentData, setEditingInstrumentData] = useState(null);

    // Update selected instrument when ID changes
    useEffect(() => {
        const inst = instruments.find(i => i.id === selectedId);
        setSelectedInstrument(inst || null);
    }, [selectedId, instruments]);

    // Click outside handler for dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (showConfigMenu && !event.target.closest('.nav-dropdown-container')) {
                setShowConfigMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [showConfigMenu]);

    // --- Auth Handlers ---
    const handleLogin = (username, password, setError) => {
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            setCurrentUser(user);
            setError('');
        } else {
            setError('Credenciales inválidas');
        }
    };

    const handleLogout = () => {
        setCurrentUser(null);
        setCurrentView('dashboard');
        setSelectedId('');
    };

    // --- Measurement Handlers ---
    // --- Measurement Handlers ---
    const handleSaveMeasurement = (newRecord) => {
        if (!selectedInstrument) {
            alert('Por favor seleccione un instrumento primero.');
            return;
        }

        const updatedInstruments = instruments.map(inst => {
            if (inst.id === selectedId) {
                // Calculate next revision based on the new measurement date and existing interval
                const nextDate = calculateNextRevision(newRecord.date, inst.revisionInterval);

                return {
                    ...inst,
                    nextRevision: nextDate || inst.nextRevision, // Fallback if calc fails
                    history: [newRecord, ...inst.history]
                };
            }
            return inst;
        });

        setInstruments(updatedInstruments);

        // Update selected instrument to reflect changes immediately
        const updatedSelected = updatedInstruments.find(i => i.id === selectedId);
        setSelectedInstrument(updatedSelected);
    };

    // --- User Management Handlers ---
    const handleAddUser = (newUser) => {
        if (users.some(u => u.username === newUser.username)) {
            alert('El nombre de usuario ya existe');
            return;
        }
        setUsers([...users, newUser]);
    };

    const handleUpdateUser = (originalUsername, updatedUser) => {
        // Check if new username exists (and is not self)
        if (originalUsername !== updatedUser.username && users.some(u => u.username === updatedUser.username)) {
            alert('El nuevo nombre de usuario/correo ya existe.');
            return;
        }
        setUsers(users.map(u => u.username === originalUsername ? updatedUser : u));
    };

    const handleDeleteUser = (username) => {
        setUsers(users.filter(u => u.username !== username));
    };

    // --- Instrument CRUD Handlers ---

    const handleOpenAddModal = () => {
        setModalMode('add');
        setEditingInstrumentData(null);
        setIsModalOpen(true);
    };

    const handleOpenEditModal = () => {
        if (!selectedInstrument) return;
        setModalMode('edit');
        setEditingInstrumentData(selectedInstrument);
        setIsModalOpen(true);
    };

    const handleSaveInstrument = (instrumentData) => {
        if (modalMode === 'add') {
            // Check if ID exists
            if (instruments.some(i => i.id === instrumentData.id)) {
                alert('El código de instrumento ya existe.');
                return;
            }
            setInstruments([...instruments, instrumentData]);
            setSelectedId(instrumentData.id); // Select new instrument
        } else {
            // Update existing
            const updated = instruments.map(i => i.id === instrumentData.id ? { ...i, ...instrumentData } : i);
            setInstruments(updated);
            // Force update of selected instrument state if needed (useEffect handles it via dependency on instruments)
        }
        setIsModalOpen(false);
    };

    const handleDeleteInstrument = (id) => {
        if (window.confirm('¿Está seguro de que desea eliminar este equipo? Esta acción no se puede deshacer.')) {
            setInstruments(instruments.filter(i => i.id !== id));
            setSelectedId(''); // Deselect
            setSelectedInstrument(null);
            setIsModalOpen(false);
        }
    };


    // --- Render Logic ---

    if (!currentUser) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <div className="app-container">
            <header className="app-header">
                <div className="logo-section">
                    <img src="/logo.png?v=2" className="app-logo" alt="Corvi Logo" />
                    <h1>REGISTRO DE INSTRUMENTOS</h1>
                </div>
                <div className="user-profile">
                    <div className="user-info">
                        <span>{currentUser.name} ({currentUser.role})</span>
                    </div>
                    <div className="header-actions">
                        <button
                            className={`nav-btn ${currentView === 'dashboard' ? 'active' : ''}`}
                            onClick={() => setCurrentView('dashboard')}
                        >
                            Dashboard
                        </button>

                        <button
                            className={`nav-btn ${currentView === 'reports' ? 'active' : ''}`}
                            onClick={() => setCurrentView('reports')}
                        >
                            Reportes
                        </button>

                        <div className="nav-dropdown-container">
                            <button
                                className={`nav-btn ${showConfigMenu ? 'active' : ''}`}
                                onClick={() => setShowConfigMenu(!showConfigMenu)}
                            >
                                Configuración
                            </button>
                            {showConfigMenu && (
                                <div className="nav-dropdown-menu">
                                    {(currentUser.role === 'admin' || currentUser.role === 'superadmin') && (
                                        <button
                                            className={`nav-btn ${currentView === 'users' ? 'active' : ''}`}
                                            onClick={() => {
                                                setCurrentView('users');
                                                setShowConfigMenu(false);
                                            }}
                                        >
                                            👥 Usuarios
                                        </button>
                                    )}
                                    <button
                                        className="nav-btn"
                                        onClick={() => {
                                            const dbData = { instruments, users, exportDate: new Date().toISOString() };
                                            const element = document.createElement("a");
                                            const file = new Blob([JSON.stringify(dbData, null, 2)], { type: 'application/json' });
                                            element.href = URL.createObjectURL(file);
                                            element.download = `backup_instrumentos_${new Date().toISOString().split('T')[0]}.json`;
                                            document.body.appendChild(element);
                                            element.click();
                                            document.body.removeChild(element);
                                            setShowConfigMenu(false);
                                        }}
                                        title="Descargar copia de seguridad"
                                    >
                                        💾 Backup
                                    </button>
                                </div>
                            )}
                        </div>
                        <button className="logout-btn" onClick={handleLogout}>Salir</button>
                    </div>
                </div>
            </header>

            <main className="dashboard-grid">
                {currentView === 'users' ? (
                    <UserManagement
                        users={users}
                        currentUser={currentUser}
                        onAddUser={handleAddUser}
                        onUpdateUser={handleUpdateUser}
                        onDeleteUser={handleDeleteUser}
                    />
                ) : currentView === 'reports' ? (
                    <ReportGenerator instruments={instruments} />
                ) : (
                    <>
                        {/* Top Row: Selector and Details Side-by-Side */}
                        <div className="dashboard-row top-section">
                            <div className="selector-section">
                                <InstrumentSelector
                                    instruments={instruments}
                                    selectedId={selectedId}
                                    onSelect={setSelectedId}
                                    onAdd={handleOpenAddModal}
                                    onEdit={handleOpenEditModal}
                                />
                            </div>
                            <div className="details-section">
                                <InstrumentDetails instrument={selectedInstrument} />
                            </div>
                        </div>

                        {/* Box 3 Container: Measurement Form + History (Last 5) */}
                        {selectedInstrument && (
                            <div className="dashboard-row split-view">
                                <div className="split-pane">
                                    <MeasurementForm onSave={handleSaveMeasurement} selectedInstrument={selectedInstrument} currentUser={currentUser} />
                                </div>
                                <div className="split-pane">
                                    <HistoryTable
                                        history={selectedInstrument.history.slice(0, 10)}
                                        instrumentId={selectedInstrument.id}
                                        instrumentName={selectedInstrument.name}
                                    />
                                </div>
                            </div>
                        )}
                    </>
                )}
            </main>

            {/* Instrument Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalMode === 'add' ? 'Agregar Nuevo Instrumento' : 'Editar Instrumento'}
            >
                <InstrumentEditForm
                    initialData={editingInstrumentData}
                    onSubmit={handleSaveInstrument}
                    onDelete={handleDeleteInstrument}
                    onCancel={() => setIsModalOpen(false)}
                />
            </Modal>
        </div>
    );
}

export default App;
