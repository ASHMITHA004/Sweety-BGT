
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addReading } from '../services/readingService';
import '../styles/AddReading.css';

function AddReading() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        reading_date: new Date().toLocaleDateString('en-CA'),
        time_slot: '',
        value: ''
    });

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage('');
        setError('');

        if (!formData.time_slot || !formData.value) {
            setError('Please fill in all fields.');
            return;
        }

        const value = Number(formData.value);

        if (!Number.isInteger(value) || value < 40 || value > 600) {
            setError('Value must be between 40 and 600 mg/dl.');
            return;
        }

        try {
            setLoading(true);

            await addReading({
                ...formData,
                value
            });

            setMessage('Glucose reading added successfully!');

           setTimeout(() => {
           navigate('/history');
           }, 1000);

        } catch (err) {
            setError(
                err.response?.data?.message || 'Unable to add reading.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="add-reading-page">
            <div className="reading-card">
                <h1>Add Glucose Reading</h1>
                <p className="reading-subtitle">
                    Track your blood glucose levels and stay healthy.
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Date</label>
                    <input
                        type="date"
                        name="reading_date"
                        value={formData.reading_date}
                        max={new Date().toLocaleDateString('en-CA')}
                        onChange={handleChange}
                        required
                    />

                    <label>Time Slot</label>
                    <select
                        name="time_slot"
                        value={formData.time_slot}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select time slot</option>
                        <option value="Morning (fasting)">
                            Morning (fasting)
                        </option>
                        <option value="After breakfast">
                            After breakfast
                        </option>
                        <option value="After lunch">
                            After lunch
                        </option>
                        <option value="After dinner">
                            After dinner
                        </option>
                    </select>

                    <label>Glucose Value (mg/dl)</label>
                    <input
                        type="number"
                        name="value"
                        placeholder="Enter value (40 - 600)"
                        min="40"
                        max="600"
                        value={formData.value}
                        onChange={handleChange}
                        required
                    />

                    {error && <p className="error-message">{error}</p>}
                    {message && <p className="success-message">{message}</p>}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Saving...' : 'Save Reading'}
                    </button>

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={() => navigate('/dashboard')}
                    >
                        Cancel
                    </button>

                </form>
            </div>
        </div>
    );
}

export default AddReading;



// function AddReading() {

//     return <h1>Add Glucose Reading</h1>;
// }

// export default AddReading;