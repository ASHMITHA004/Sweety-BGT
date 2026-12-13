
import { useState } from 'react';
import {
    getDailyReport,
    getMonthToDateReport,
    getPreviousMonthReport
} from '../services/reportService';
import '../styles/Reports.css';

function Reports() {
    const [reportType, setReportType] = useState('daily');

    const [selectedDate, setSelectedDate] = useState(
        new Date().toLocaleDateString('en-CA')
    );

    const [reportData, setReportData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const loadReport = async () => {
        setLoading(true);
        setError('');
        setReportData(null);

        try {
            let response;

            if (reportType === 'daily') {
                response = await getDailyReport(selectedDate);
            } else if (reportType === 'month-to-date') {
                response = await getMonthToDateReport(selectedDate);
            } else {
                response = await getPreviousMonthReport(selectedDate);
            }

            console.log('Report API Response:', response.data);
            setReportData(response.data);

        } catch (err) {
            console.error('Report error:', err);
            setError(
                err.response?.data?.message || 'Unable to load report.'
            );
        } finally {
            setLoading(false);
        }
    };

    // Extract summary and reading details from API response
    const data = reportData || {};

    const summary =
        data.summary || data.statistics || data.report || data;

    const readings = Array.isArray(data)
        ? data
        : data.readings || data.details || data.records || [];

    const highest =
        summary.highest ?? summary.highest_value ??
        summary.max_value ?? summary.max;

    const lowest =
        summary.lowest ?? summary.lowest_value ??
        summary.min_value ?? summary.min;

    const average =
        summary.average ?? summary.average_value ??
        summary.avg_value ?? summary.avg;

    const count =
        summary.count ?? summary.total_readings ??
        summary.total ?? readings.length;

    const formatDate = (date) => {
        if (!date) return '-';

        return String(date).slice(0, 10);
    };

    const reportTitle = {
        daily: 'Daily Report',
        'month-to-date': 'Month-to-Date Report',
        previous: 'Previous Month Report'
    };

    return (
        <div className="reports-page">

            <div className="reports-container">

                <h1>Glucose Reports</h1>

                <p className="reports-subtitle">
                    Monitor and understand your glucose readings.
                </p>

                <div className="report-filter">

                    <label>Select Report</label>

                    <select
                        value={reportType}
                        onChange={(e) => {
                            setReportType(e.target.value);
                            setReportData(null);
                            setError('');
                        }}
                    >
                        <option value="daily">Daily Report</option>
                        <option value="month-to-date">
                            Month-to-Date Report
                        </option>
                        <option value="previous">
                            Previous Month Report
                        </option>
                    </select>

                    <label>Select Date</label>

                    <input
                        type="date"
                        value={selectedDate}
                        max={new Date().toLocaleDateString('en-CA')}
                        onChange={(e) => {
                            setSelectedDate(e.target.value);
                            setReportData(null);
                            setError('');
                        }}
                    />

                    <button
                        onClick={loadReport}
                        disabled={loading || !selectedDate}
                    >
                        {loading ? 'Generating...' : 'Generate Report'}
                    </button>

                </div>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {reportData && (
                    <div className="report-results">

                        <h2>{reportTitle[reportType]}</h2>

                        <div className="report-cards">

                            <div className="report-card">
                                <p>Highest</p>
                                <h2>{highest ?? '-'}</h2>
                                <span>mg/dl</span>
                            </div>

                            <div className="report-card">
                                <p>Lowest</p>
                                <h2>{lowest ?? '-'}</h2>
                                <span>mg/dl</span>
                            </div>

                            <div className="report-card">
                                <p>Average</p>
                                <h2>
                                    {average == null
                                        ? '-'
                                        : Number(average).toFixed(1)}
                                </h2>
                                <span>mg/dl</span>
                            </div>

                            <div className="report-card">
                                <p>Total Readings</p>
                                <h2>{count ?? 0}</h2>
                                <span>readings</span>
                            </div>

                        </div>

                        <h2 className="readings-heading">
                            Individual Readings
                        </h2>

                        {readings.length === 0 ? (

                            <div className="empty-report">
                                No readings found for this period.
                            </div>

                        ) : (

                            <div className="report-table-wrapper">

                                <table className="report-table">

                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Time Slot</th>
                                            <th>Glucose Value</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {readings.map((reading) => (
                                            <tr key={reading.id}>
                                                <td>
                                                    {formatDate(reading.reading_date)}
                                                </td>

                                                <td>{reading.time_slot}</td>

                                                <td>
                                                    {reading.value} mg/dl
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>
                )}

            </div>

        </div>
    );
}

export default Reports;



// function Reports() {
//     return <h1>Reports</h1>;
// }

// export default Reports;
