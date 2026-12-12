
const pool = require('../config/db');

const createTables = async () => {
    try {

        // USER TABLE
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                name VARCHAR(100) NOT NULL,
                email VARCHAR(150) UNIQUE NOT NULL,
                password_hash TEXT NOT NULL,
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
            );
        `);

        // GLUCOSE READINGS TABLE
        await pool.query(`
            CREATE TABLE IF NOT EXISTS glucose_readings (
                id SERIAL PRIMARY KEY,
                user_id INTEGER NOT NULL,
                reading_date DATE NOT NULL,
                time_slot VARCHAR(30) NOT NULL,
                value INTEGER NOT NULL,
                created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,

                CONSTRAINT fk_user
                    FOREIGN KEY (user_id)
                    REFERENCES users(id)
                    ON DELETE CASCADE,

                CONSTRAINT valid_glucose_value
                    CHECK (value BETWEEN 40 AND 600),

                CONSTRAINT valid_time_slot
                    CHECK (
                        time_slot IN (
                            'Morning (fasting)',
                            'After breakfast',
                            'After lunch',
                            'After dinner'
                        )
                    ),

                CONSTRAINT unique_daily_slot
                    UNIQUE (user_id, reading_date, time_slot)
            );
        `);

        console.log('User Table Created Successfully');
        console.log('Glucose Readings Table Created Successfully');

    } catch (error) {
        console.error('Database Table Creation Failed:', error.message);
    } finally {
        await pool.end();
    }
};

createTables();
