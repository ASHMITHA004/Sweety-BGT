
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/authService';
import '../styles/Auth.css';

function Login() {
    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: '',
        password: ''
    });

    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');

        if (!loginData.email || !loginData.password) {
            setErrorMessage('Please enter email and password.');
            return;
        }

        try {
            setLoading(true);

            const response = await login(loginData);

            localStorage.setItem('token', response.data.token);

            if (response.data.user) {
                localStorage.setItem(
                    'user',
                    JSON.stringify(response.data.user)
                );
            }

            navigate('/dashboard');

        } catch (error) {
            setErrorMessage(
                error.response?.data?.message || 'Login failed. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <div className="auth-brand">
                    <h1>Sweety</h1>
                    <p>Your health, your numbers, your care.</p>
                </div>

                <h2>Welcome Back!</h2>
                <p className="auth-subtitle">
                    Sign in to track your blood glucose levels.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={loginData.email}
                        onChange={handleChange}
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={loginData.password}
                        onChange={handleChange}
                    />

                    {errorMessage && (
                        <p className="error-message">{errorMessage}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Signing in...' : 'Login'}
                    </button>

                </form>

                <p className="auth-footer">
                    Don't have an account?
                    <Link to="/signup"> Create Account</Link>
                </p>

            </div>
        </div>
    );
}

export default Login;


// function Login() {

//     return <h1>Login Page</h1>;
// }

// export default Login;

