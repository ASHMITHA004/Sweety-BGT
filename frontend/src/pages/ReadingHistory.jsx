
import { useEffect, useState } from 'react';
import {
    getAllReadings,
    updateReading,
    deleteReading
} from '../services/readingService';
import '../styles/ReadingHistory.css';

function ReadingHistory() {

    const [readings, setReadings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingId, setEditingId] = useState(null);

    const [editData, setEditData] = useState({
        reading_date: '',
        time_slot: '',
        value: ''
    });

    // GET ALL READINGS
    const loadReadings = async () => {
        try {
            const response = await getAllReadings();

            const data = response.data;

            if (Array.isArray(data)) {
                setReadings(data);
            } else if (Array.isArray(data.readings)) {
                setReadings(data.readings);
            } else {
                setReadings([]);
            }

        } catch (err) {
            console.error(err);
            setError('Unable to load reading history.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadReadings();
    }, []);

    // OPEN EDIT FORM
    const handleEdit = (reading) => {
        setEditingId(reading.id);

        setEditData({
            reading_date: String(reading.reading_date).slice(0, 10),
            time_slot: reading.time_slot,
            value: reading.value
        });
    };

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {
        setEditData({
            ...editData,
            [e.target.name]: e.target.value
        });
    };

    // UPDATE READING
    const handleUpdate = async (e) => {
        e.preventDefault();

        const value = Number(editData.value);

        if (!Number.isInteger(value) || value < 40 || value > 600) {
            setError('Value must be between 40 and 600 mg/dl.');
            return;
        }

        try {
            await updateReading(editingId, {
                ...editData,
                value
            });

            setEditingId(null);
            setError('');

            await loadReadings();

            alert('Reading updated successfully!');

        } catch (err) {
            setError(
                err.response?.data?.message || 'Unable to update reading.'
            );
        }
    };

    // DELETE READING
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            'Are you sure you want to delete this reading?'
        );

        if (!confirmDelete) return;

        try {
            await deleteReading(id);

            await loadReadings();

            alert('Reading deleted successfully!');

        } catch (err) {
            setError(
                err.response?.data?.message || 'Unable to delete reading.'
            );
        }
    };

    if (loading) {
        return <h2 className="history-loading">Loading readings...</h2>;
    }

    return (
        <div className="history-page">

            <div className="history-container">

                <h1>Reading History</h1>

                <p className="history-subtitle">
                    View and manage your glucose readings.
                </p>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {editingId !== null && (
                    <div className="edit-card">

                        <h2>Update Reading</h2>

                        <form onSubmit={handleUpdate}>

                            <label>Date</label>
                            <input
                                type="date"
                                name="reading_date"
                                value={editData.reading_date}
                                max={new Date().toLocaleDateString('en-CA')}
                                onChange={handleChange}
                                required
                            />

                            <label>Time Slot</label>
                            <select
                                name="time_slot"
                                value={editData.time_slot}
                                onChange={handleChange}
                                required
                            >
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
                                min="40"
                                max="600"
                                value={editData.value}
                                onChange={handleChange}
                                required
                            />

                            <button type="submit">
                                Update Reading
                            </button>

                            <button
                                type="button"
                                className="cancel-edit"
                                onClick={() => {
                                    setEditingId(null);
                                    setError('');
                                }}
                            >
                                Cancel
                            </button>

                        </form>
                    </div>
                )}

                {readings.length === 0 ? (

                    <div className="empty-history">
                        <h2>No Readings Found</h2>
                        <p>Add your first glucose reading to see it here.</p>
                    </div>

                ) : (

                    <div className="history-table-wrapper">

                        <table className="history-table">

                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Time Slot</th>
                                    <th>Glucose Value</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {readings.map((reading) => (

                                    <tr key={reading.id}>

                                        <td>
                                            {String(reading.reading_date).slice(0, 10)}
                                        </td>

                                        <td>{reading.time_slot}</td>

                                        <td>
                                            <strong>{reading.value} mg/dl</strong>
                                        </td>

                                        <td>
                                            <button
                                                className="edit-button"
                                                onClick={() => handleEdit(reading)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-button"
                                                onClick={() => handleDelete(reading.id)}
                                            >
                                                Delete
                                            </button>
                                        </td>

                                    </tr>

                                ))}
                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
}

export default ReadingHistory;



// function ReadingHistory() {
//     return <h1>Reading History</h1>;
// }

// export default ReadingHistory;