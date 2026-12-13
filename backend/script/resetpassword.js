
const readline = require('readline');
const bcrypt = require('bcrypt');
const pool = require('../config/db');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function resetPassword() {
    try {
        const email = await new Promise(resolve => {
            rl.question('Enter your registered email: ', resolve);
        });

        const newPassword = await new Promise(resolve => {
            rl.question('Enter your new password: ', resolve);
        });

        if (!newPassword || newPassword.length < 6) {
            console.log('Password must contain at least 6 characters.');
            return;
        }

        const result = await pool.query(
            'SELECT id FROM users WHERE email = $1',
            [email]
        );

        if (result.rows.length === 0) {
            console.log('User not found. Please check your email.');
            return;
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await pool.query(
            'UPDATE users SET password_hash = $1 WHERE email = $2',
            [hashedPassword, email]
        );

        console.log('Password reset successfully!');
    } catch (error) {
        console.log('Error:', error.message);
    } finally {
        rl.close();
        await pool.end();
    }
}

resetPassword();
