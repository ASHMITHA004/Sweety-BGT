
import { useEffect, useState } from 'react';
import { getAllReadings } from '../services/readingService';
import '../styles/Dashboard.css';

function Dashboard() {
    const [readings, setReadings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        loadReadings();
    }, []);

    
const loadReadings = async () => {
    try {
        const response = await getAllReadings();

        console.log("API Response:", response.data);

        const data = response.data;

        if (Array.isArray(data)) {
            setReadings(data);
        } else if (Array.isArray(data.readings)) {
            setReadings(data.readings);
        } else {
            setReadings([]);
        }

    } catch (error) {
        console.error("Error loading readings:", error);
        setReadings([]);
    } finally {
        setLoading(false);
    }
};


    const values = readings.map(reading => Number(reading.value));

    const total = values.length;
    const highest = total ? Math.max(...values) : 0;
    const lowest = total ? Math.min(...values) : 0;

    const average = total
        ? (values.reduce((sum, value) => sum + value, 0) / total).toFixed(1)
        : '0.0';

    if (loading) {
        return <p className="dashboard-message">Loading dashboard...</p>;
    }

    return (
        <div className="dashboard-container">

            <div className="dashboard-heading">
                <h1>Dashboard</h1>
                <p>Welcome to your blood glucose overview.</p>
            </div>

            {errorMessage && (
                <p className="error-message">{errorMessage}</p>
            )}

            <div className="stats-grid">

                <div className="stat-card">
                    <p>Total Readings</p>
                    <h2>{total}</h2>
                    <span>Recorded readings</span>
                </div>

                <div className="stat-card">
                    <p>Highest Value</p>
                    <h2>{highest}</h2>
                    <span>mg/dl</span>
                </div>

                <div className="stat-card">
                    <p>Lowest Value</p>
                    <h2>{lowest}</h2>
                    <span>mg/dl</span>
                </div>

                <div className="stat-card">
                    <p>Average Value</p>
                    <h2>{average}</h2>
                    <span>mg/dl</span>
                </div>

            </div>

            <div className="recent-readings">
                <h2>Recent Readings</h2>

                {readings.length === 0 ? (
                    <p>No readings recorded yet. Add your first reading!</p>
                ) : (
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Time Slot</th>
                                    <th>Glucose Value</th>
                                </tr>
                            </thead>

                            <tbody>
                                {readings.slice(0, 5).map(reading => (
                                    <tr key={reading.id}>
                                        <td>
                                            {String(reading.reading_date).slice(0, 10)}
                                        </td>
                                        <td>{reading.time_slot}</td>
                                        <td>{reading.value} mg/dl</td>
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

export default Dashboard;


// function Dashboard() {
//     return <h1>Dashboard</h1>;
// }

// export default Dashboard;