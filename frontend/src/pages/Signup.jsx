
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signup } from '../services/authService';
import '../styles/Auth.css';

function Signup() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setErrorMessage('');
        setSuccessMessage('');

        if (!formData.name.trim() ||
            !formData.email.trim() ||
            !formData.password) {
            setErrorMessage('Please fill in all fields.');
            return;
        }

        if (formData.password.length < 6) {
            setErrorMessage('Password must contain at least 6 characters.');
            return;
        }

        try {
            setLoading(true);

            await signup(formData);

            setSuccessMessage('Account created successfully!');

            setTimeout(() => {
                navigate('/login');
            }, 1000);

        } catch (error) {
            setErrorMessage(
                error.response?.data?.message || 'Signup failed. Please try again.'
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

                <h2>Create Account</h2>
                <p className="auth-subtitle">
                    Start monitoring your blood glucose levels.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                    />

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={handleChange}
                    />

                    {errorMessage && (
                        <p className="error-message">{errorMessage}</p>
                    )}

                    {successMessage && (
                        <p className="success-message">{successMessage}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>

                </form>

                <p className="auth-footer">
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

            </div>
        </div>
    );
}

export default Signup;



// function Signup() {
//     return <h1>Signup Page</h1>;
// }

// export default Signup;