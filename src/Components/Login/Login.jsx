import { FaUser, FaLock } from 'react-icons/fa';
import './Login.css';

import { useState } from 'react';

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const handleSubmit = (event) => {
        event.preventDefault();
        alert("Validando dados... " + username);
    };

    return (
        <div className='container'>
            <form action="" onSubmit={handleSubmit}>
                <h1>Acesse o Sistema</h1>
                <div class="input-field">
                    <input type="email" onChange={(e) => setUsername(e.target.value)} placeholder='E-mail' />
                    <FaUser className='icon' />
                </div>
                <div class="input-field">
                    <input type="password" onChange={(e) => setPassword(e.target.value)} placeholder='Senha' />
                    <FaLock className='icon' />
                </div>
                <div className="recall-forget">
                    <label>
                        <input type="checkbox" />
                        Lembre de mim
                    </label>
                    <a href="#">Esqueci minha senha</a>
                </div>
                <button>Entrar</button>
                <div className="signup">
                    <p>Não tem uma conta? <a href="#">Cadastre-se</a></p>
                </div>
            </form>
        </div>
    );
};

export default Login
