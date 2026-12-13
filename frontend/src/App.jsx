
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import AddReading from './pages/AddReading';
import ReadingHistory from './pages/ReadingHistory';
import Reports from './pages/Reports';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public pages */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Protected pages */}
                <Route element={<ProtectedRoute />}>
                    <Route element={<>
                        <Navbar />
                        <Dashboard />
                    </>} path="/dashboard" />

                    <Route element={<>
                        <Navbar />
                        <AddReading />
                    </>} path="/add-reading" />

                    <Route element={<>
                        <Navbar />
                        <ReadingHistory />
                    </>} path="/history" />

                    <Route element={<>
                        <Navbar />
                        <Reports />
                    </>} path="/reports" />
                </Route>

                {/* Default route */}
                <Route path="/" element={<Navigate to="/login" />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
