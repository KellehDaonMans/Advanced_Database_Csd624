
const sql = require('mssql');
const path = require('path');

// Load environment variables from backend/.env
require('dotenv').config({
    path: path.join(__dirname, '.env')
});

// SQL Server configuration
const config = {
    server: process.env.DB_SERVER,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: parseInt(process.env.DB_PORT, 10) || 1433,

    options: {
        encrypt: process.env.DB_ENCRYPT === 'true',
        trustServerCertificate: true,
        enableArithAbort: true
    },

    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000
    }
};

// Validate configuration
if (
    !config.server ||
    !config.database ||
    !config.user ||
    !config.password
) {
    console.error('Database configuration is incomplete.');
    console.error(
        'Check DB_SERVER, DB_NAME, DB_USER and DB_PASSWORD in backend/.env'
    );

    process.exit(1);
}

// Display safe diagnostic information
console.log('--- SQL SERVER CONFIGURATION ---');
console.log('Server:', config.server);
console.log('Database:', config.database);
console.log('Username:', config.user);
console.log('Port:', config.port);
console.log('Password loaded:', Boolean(config.password));
console.log('--------------------------------');

// Create SQL Server connection pool
const poolPromise = new sql.ConnectionPool(config)
    .connect()
    .then(pool => {
        console.log('Connected to SQL Server successfully!');
        return pool;
    })
    .catch(err => {
        console.error('SQL Server connection failed.');
        console.error('Error code:', err.code);
        console.error('Error message:', err.message);
        console.error(
            'Original error:',
            err.originalError?.message || 'No additional error details'
        );

        if (err.code === 'ELOGIN') {
            console.error(
                'SQL Server rejected the login. Check the SQL login credentials and authentication mode.'
            );
        }

        throw err;
    });

module.exports = {
    sql,
    poolPromise
};
