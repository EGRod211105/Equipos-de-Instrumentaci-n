import { useState } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Basic validation passed to parent handler
        onLogin(username.trim(), password, setError);
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <img src="/logo.png?v=2" alt="Logo" className="login-logo" />
                <h2>Iniciar Sesión</h2>
                {error && <p className="error-msg">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Usuario</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Ingrese su usuario"
                        />
                    </div>
                    <div className="form-group">
                        <label>Contraseña</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Ingrese su contraseña"
                        />
                    </div>
                    <button type="submit" className="login-btn">Entrar</button>
                </form>
            </div>
        </div>
    );
};

export default Login;
