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
    console.log('Connected to database');

    // Create regions table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS regions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('✓ Regions table created');

    // Create diagnosis_history table
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS diagnosis_history (
        id INT AUTO_INCREMENT PRIMARY KEY,
        region_id INT NOT NULL,
        disease_id INT NOT NULL,
        certanity DOUBLE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (region_id) REFERENCES regions(id) ON DELETE CASCADE,
        FOREIGN KEY (disease_id) REFERENCES diseases(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    console.log('✓ Diagnosis_history table created');

    // Insert regions if not exist
    const [existingRegions] = await connection.execute('SELECT COUNT(*) as count FROM regions');
    if (existingRegions[0].count === 0) {
      const regions = [
        'Sleman', 'Kalasan', 'Ngemplak', 'Ngaglik', 'Mlati',
        'Depok', 'Berbah', 'Prambanan', 'Seyegan', 'Tempel',
        'Turi', 'Pakem', 'Cangkringan'
      ];

      for (const region of regions) {
        await connection.execute(
          'INSERT INTO regions (name) VALUES (?)',
          [region]
        );
      }
      console.log('✓ Regions data inserted');
    } else {
      console.log('✓ Regions already exist');
    }

    console.log('Database update completed successfully!');
  } catch (error) {
    console.error('Error updating database:', error);
  } finally {
    await connection.end();
  }
}

updateDatabase();