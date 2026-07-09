const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../server/.env') });

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  port: parseInt(process.env.DB_PORT || '3306', 10),
};

const DBNAME = process.env.DB_NAME || 'padi_expert_system';

async function seed() {
  let connection;
  try {
    console.log('Connecting to MySQL host...', dbConfig.host);
    connection = await mysql.createConnection(dbConfig);

    console.log(`Creating database '${DBNAME}' if not exists...`);
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DBNAME}\``);
    await connection.query(`USE \`${DBNAME}\``);
    console.log(`Using database '${DBNAME}'`);

    console.log('Reading schema.sql...');
    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');

    // Split schema file by semicolon to execute queries one by one
    // Filter out empty lines or comments
    const queries = schemaSql
      .split(';')
      .map(q => q.trim())
      .filter(q => q.length > 0 && !q.startsWith('--'));

    console.log('Executing schema queries...');
    for (const query of queries) {
      await connection.query(query);
    }
    console.log('Tables created successfully.');

    // 1. Seed Admin User
    const [existingUsers] = await connection.query('SELECT * FROM users WHERE email = ?', ['admin@padisehat.com']);
    if (existingUsers.length === 0) {
      console.log('Seeding default admin user...');
      const hashedPassword = await bcrypt.hash('password', 10);
      await connection.query(
        'INSERT INTO users (email, password, role) VALUES (?, ?, ?)',
        ['admin@padisehat.com', hashedPassword, 'admin']
      );
      console.log('Admin user seeded: admin@padisehat.com / password');
    } else {
      console.log('Admin user already exists, skipping.');
    }

    // 2. Seed Diseases
    const diseases = [
      {
        code: 'P001',
        name: 'Penyakit Blas (Blast Disease)',
        latin_name: 'Pyricularia oryzae',
        description: 'Penyakit blas adalah penyakit yang disebabkan oleh jamur Pyricularia oryzae. Penyakit ini menyerang daun, batang, dan malai padi.',
        causes: JSON.stringify([
          'Kelembaban tinggi (90-95%)',
          'Curah hujan tinggi',
          'Penggunaan nitrogen berlebihan',
          'Tanaman terlalu rapat'
        ]),
        treatments: JSON.stringify([
          'Aplikasi fungisida berbahan aktif Tricyclazole',
          'Semprot dengan fungisida Isoprothiolane',
          'Gunakan fungisida Azoxystrobin pada tahap awal',
          'Lakukan penyemprotan 2-3 kali dengan interval 7-10 hari'
        ]),
        prevention: JSON.stringify([
          'Gunakan varietas tahan penyakit',
          'Atur jarak tanam yang baik (20x20 cm atau 25x25 cm)',
          'Kelola penggunaan pupuk nitrogen secara tepat',
          'Lakukan drainase yang baik',
          'Rotasi tanaman dengan tanaman non-padi'
        ]),
        severity: 'high'
      },
      {
        code: 'P002',
        name: 'Hawar Daun Bakteri (Bacterial Leaf Blight)',
        latin_name: 'Xanthomonas oryzae pv. oryzae',
        description: 'Penyakit hawar daun bakteri disebabkan oleh bakteri Xanthomonas oryzae. Menyebar melalui air irigasi, air hujan, kontak langsung, dan alat pertanian.',
        causes: JSON.stringify([
          'Curah hujan tinggi disertai angin kencang',
          'Suhu hangat dan kelembaban tinggi',
          'Pemupukan nitrogen berlebih',
          'Jarak tanam terlalu rapat'
        ]),
        treatments: JSON.stringify([
          'Semprot bakterisida berbahan aktif tembaga (Copper hydroxide)',
          'Gunakan Streptomycin sulfate jika infeksi meluas',
          'Kurangi debit pengairan tanah yang tergenang'
        ]),
        prevention: JSON.stringify([
          'Gunakan benih dan bibit padi yang sehat bebas bakteri',
          'Gunakan jarak tanam yang cukup lebar (Sistem Jajar Legowo)',
          'Terapkan pemupukan nitrogen yang berimbang'
        ]),
        severity: 'high'
      },
      {
        code: 'P003',
        name: 'Bercak Coklat (Brown Spot)',
        latin_name: 'Bipolaris oryzae',
        description: 'Penyakit bercak coklat disebabkan oleh jamur Bipolaris oryzae. Sering kali berkembang pada tanaman yang kekurangan nutrisi.',
        causes: JSON.stringify([
          'Kekurangan unsur hara makro (terutama kalium)',
          'Tanah dengan drainase yang sangat buruk',
          'Kelembaban tinggi dan stres kekeringan'
        ]),
        treatments: JSON.stringify([
          'Aplikasi fungisida berbahan aktif Mancozeb atau Propineb',
          'Berikan pupuk Kalium (KCl) tambahan secara seimbang',
          'Perbaiki tata air tanah'
        ]),
        prevention: JSON.stringify([
          'Gunakan benih berkualitas tinggi',
          'Terapkan pemupukan NPK secara seimbang dan cukup',
          'Lakukan pengolahan tanah secara sempurna'
        ]),
        severity: 'medium'
      },
      {
        code: 'P004',
        name: 'Busuk Pelepah (Sheath Blight)',
        latin_name: 'Rhizoctonia solani',
        description: 'Penyakit busuk pelepah menyerang pelepah daun bagian bawah kemudian menjalar ke pelepah bagian atas dan daun.',
        causes: JSON.stringify([
          'Suhu hangat dan kelembaban mikro sangat tinggi',
          'Jarak tanam yang terlalu padat dan rimbun'
        ]),
        treatments: JSON.stringify([
          'Semprot fungisida berbahan aktif Validamycin atau Hexaconazole',
          'Keringkan sawah secara berkala (intermittent irrigation)'
        ]),
        prevention: JSON.stringify([
          'Atur kerapatan tanam dengan sistem legowo',
          'Hindari pemberian pupuk nitrogen berlebih',
          'Bersihkan sisa jerami tanaman yang sakit'
        ]),
        severity: 'medium'
      },
      {
        code: 'P005',
        name: 'Virus Tungro (Tungro Disease)',
        latin_name: 'Rice tungro virus',
        description: 'Tungro disebabkan oleh infeksi ganda dua virus yang ditularkan oleh serangga vektor wereng hijau.',
        causes: JSON.stringify([
          'Populasi vektor wereng hijau (Nephotettix virescens) yang tinggi',
          'Adanya sumber tanaman padi sakit di dekatnya'
        ]),
        treatments: JSON.stringify([
          'Cabut dan benamkan tanaman yang terinfeksi',
          'Semprot insektisida untuk mengendalikan wereng hijau'
        ]),
        prevention: JSON.stringify([
          'Terapkan pola tanam serentak dalam satu wilayah',
          'Gunakan varietas padi yang tahan terhadap tungro/wereng hijau'
        ]),
        severity: 'high'
      }
    ];

    console.log('Seeding diseases...');
    for (const d of diseases) {
      const [existing] = await connection.query('SELECT * FROM diseases WHERE code = ?', [d.code]);
      if (existing.length === 0) {
        await connection.query(
          'INSERT INTO diseases (code, name, latin_name, description, causes, treatments, prevention, severity) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [d.code, d.name, d.latin_name, d.description, d.causes, d.treatments, d.prevention, d.severity]
        );
        console.log(`Disease ${d.code} seeded.`);
      }
    }

    // 3. Seed Symptoms
    const symptoms = [
      { code: 'G001', name: 'Bercak coklat pada daun', description: 'Bercak berwarna coklat berbentuk bulat hingga oval pada permukaan daun.', category: 'visual' },
      { code: 'G002', name: 'Daun menguning', description: 'Perubahan warna daun dari hijau menjadi kuning/oranye.', category: 'visual' },
      { code: 'G003', name: 'Bercak bulat kecil', description: 'Bercak berbentuk bulat kecil berwarna gelap pada daun atau bulir.', category: 'visual' },
      { code: 'G004', name: 'Daun mengering dan rapuh', description: 'Daun menjadi kering, mati, dan rapuh seperti terbakar.', category: 'kondisi' },
      { code: 'G005', name: 'Bercak basah/berair di tepi daun', description: 'Bercak kebasah-basahan pada pinggiran daun yang berubah kelabu-putih.', category: 'visual' },
      { code: 'G006', name: 'Hama wereng hijau terlihat', description: 'Adanya populasi serangga wereng hijau pada pangkal tanaman.', category: 'hama' },
      { code: 'G007', name: 'Bercak berbentuk belah ketupat', description: 'Bercak khas menyerupai belah ketupat lebar di bagian tengah dan meruncing di ujung.', category: 'visual' },
      { code: 'G008', name: 'Malai patah/leher malai busuk', description: 'Pangkal malai membusuk menjadi coklat dan patah sehingga bulir padi hampa.', category: 'kondisi' },
      { code: 'G009', name: 'Daun melipat dan layu (kresek)', description: 'Seluruh daun layu, melipat, dan berwarna pucat keabu-abuan.', category: 'kondisi' }
    ];

    console.log('Seeding symptoms...');
    for (const s of symptoms) {
      const [existing] = await connection.query('SELECT * FROM symptoms WHERE code = ?', [s.code]);
      if (existing.length === 0) {
        await connection.query(
          'INSERT INTO symptoms (code, name, description, category) VALUES (?, ?, ?, ?)',
          [s.code, s.name, s.description, s.category]
        );
        console.log(`Symptom ${s.code} seeded.`);
      }
    }

    // Fetch IDs for rules
    const [dbDiseases] = await connection.query('SELECT id, code FROM diseases');
    const [dbSymptoms] = await connection.query('SELECT id, code FROM symptoms');

    const diseaseMap = {};
    dbDiseases.forEach(d => { diseaseMap[d.code] = d.id; });

    const symptomMap = {};
    dbSymptoms.forEach(s => { symptomMap[s.code] = s.id; });

    // 4. Seed Rules
    const rules = [
      // P001 (Blas): G001 (0.8), G002 (0.6), G007 (0.9), G008 (0.7)
      { diseaseCode: 'P001', symptomCode: 'G001', cf: 0.8 },
      { diseaseCode: 'P001', symptomCode: 'G002', cf: 0.6 },
      { diseaseCode: 'P001', symptomCode: 'G007', cf: 0.9 },
      { diseaseCode: 'P001', symptomCode: 'G008', cf: 0.7 },

      // P002 (Hawar Daun Bakteri): G002 (0.9), G005 (0.8), G009 (0.7)
      { diseaseCode: 'P002', symptomCode: 'G002', cf: 0.9 },
      { diseaseCode: 'P002', symptomCode: 'G005', cf: 0.8 },
      { diseaseCode: 'P002', symptomCode: 'G009', cf: 0.7 },

      // P003 (Bercak Coklat): G001 (0.7), G003 (0.9), G004 (0.6)
      { diseaseCode: 'P003', symptomCode: 'G001', cf: 0.7 },
      { diseaseCode: 'P003', symptomCode: 'G003', cf: 0.9 },
      { diseaseCode: 'P003', symptomCode: 'G004', cf: 0.6 },

      // P004 (Busuk Pelepah): G005 (0.7), G009 (0.6)
      { diseaseCode: 'P004', symptomCode: 'G005', cf: 0.7 },
      { diseaseCode: 'P004', symptomCode: 'G009', cf: 0.6 },

      // P005 (Virus Tungro): G002 (0.8), G004 (0.7), G006 (0.9)
      { diseaseCode: 'P005', symptomCode: 'G002', cf: 0.8 },
      { diseaseCode: 'P005', symptomCode: 'G004', cf: 0.7 },
      { diseaseCode: 'P005', symptomCode: 'G006', cf: 0.9 }
    ];

    console.log('Seeding rules...');
    for (const r of rules) {
      const diseaseId = diseaseMap[r.diseaseCode];
      const symptomId = symptomMap[r.symptomCode];

      if (diseaseId && symptomId) {
        const [existing] = await connection.query('SELECT * FROM rules WHERE disease_id = ? AND symptom_id = ?', [diseaseId, symptomId]);
        if (existing.length === 0) {
          await connection.query(
            'INSERT INTO rules (disease_id, symptom_id, cf) VALUES (?, ?, ?)',
            [diseaseId, symptomId, r.cf]
          );
          console.log(`Rule for ${r.diseaseCode} -> ${r.symptomCode} (${r.cf}) seeded.`);
        }
      }
    }

    console.log('Database seeding finished successfully.');

  } catch (error) {
    console.error('Seeding failed:', error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seed();
