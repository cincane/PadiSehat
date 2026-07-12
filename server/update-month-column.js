const mysql = require('mysql2/promise');
require('dotenv').config();

async function updateDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'padi_expert_system'
  });

  try {
    console.log('📡 Connected to database');

    // Cek apakah kolom month sudah ada
    const [columns] = await connection.query(`
      SELECT COLUMN_NAME 
      FROM INFORMATION_SCHEMA.COLUMNS 
      WHERE TABLE_NAME = 'diagnosis_history' 
      AND COLUMN_NAME = 'month'
    `);

    if (columns.length === 0) {
      console.log('📝 Adding month column...');
      await connection.execute(`
        ALTER TABLE diagnosis_history 
        ADD COLUMN month VARCHAR(7) NULL DEFAULT NULL AFTER certanity
      `);
      console.log('✅ Month column added');
    } else {
      console.log('✅ Month column already exists');
    }

    // Update existing data
    console.log('📝 Updating existing data...');
    const [result] = await connection.execute(`
      UPDATE diagnosis_history 
      SET month = DATE_FORMAT(created_at, '%Y-%m') 
      WHERE month IS NULL
    `);
    console.log(`✅ Updated ${result.affectedRows} rows`);

    // Add index
    console.log('📝 Adding index...');
    try {
      await connection.execute(`
        ALTER TABLE diagnosis_history 
        ADD INDEX idx_month (month)
      `);
      console.log('✅ Index added');
    } catch (err) {
      if (err.code === 'ER_DUP_KEYNAME') {
        console.log('✅ Index already exists');
      } else {
        throw err;
      }
    }

    // Verify
    const [rows] = await connection.query(`
      SELECT month, COUNT(*) as total 
      FROM diagnosis_history 
      GROUP BY month 
      ORDER BY month DESC
    `);
    console.log('\n📊 Monthly data:');
    console.table(rows);

    console.log('\n✅ Database update completed successfully!');

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    await connection.end();
  }
}

updateDatabase();