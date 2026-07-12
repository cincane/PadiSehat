// const express = require('express');
// const router = express.Router();
// const pool = require('../db');

// // @route   POST /api/diagnose
// // @desc    Calculate Certainty Factor diagnosis
// router.post('/', async (req, res) => {
//   const { symptoms } = req.body; // symptoms: { [symptomIdOrCode]: userCF }

//   if (!symptoms || Object.keys(symptoms).length === 0) {
//     return res.status(400).json({ message: 'Mohon pilih minimal satu gejala untuk diagnosa.' });
//   }

//   try {
//     // Fetch all diseases
//     const [dbDiseases] = await pool.query('SELECT * FROM diseases');
    
//     // Fetch all symptoms to create a map (in case keys are codes instead of IDs)
//     const [dbSymptoms] = await pool.query('SELECT id, code FROM symptoms');
    
//     // Fetch all rules
//     const [dbRules] = await pool.query('SELECT * FROM rules');

//     // Create symptom mapping for easy lookup
//     const symptomIdMap = {};
//     dbSymptoms.forEach(s => {
//       symptomIdMap[s.id] = s.id;
//       symptomIdMap[s.code] = s.id;
//     });

//     // Translate input symptoms keys to DB symptom IDs
//     const userSelections = {};
//     Object.entries(symptoms).forEach(([key, val]) => {
//       const dbId = symptomIdMap[key];
//       if (dbId !== undefined) {
//         userSelections[dbId] = parseFloat(val);
//       }
//     });

//     if (Object.keys(userSelections).length === 0) {
//       return res.status(400).json({ message: 'Gejala yang dipilih tidak terdaftar di sistem.' });
//     }

//     // Group rules by disease_id
//     const rulesByDisease = {};
//     dbRules.forEach(rule => {
//       if (!rulesByDisease[rule.disease_id]) {
//         rulesByDisease[rule.disease_id] = [];
//       }
//       rulesByDisease[rule.disease_id].push(rule);
//     });

//     // Calculate CF for each disease
//     const results = dbDiseases.map(disease => {
//       const rules = rulesByDisease[disease.id] || [];
//       const itemCFs = [];

//       rules.forEach(rule => {
//         const userCF = userSelections[rule.symptom_id];
//         if (userCF !== undefined && userCF > 0) {
//           // CF[H,E] = CF[Rule] * CF[User]
//           const ruleCF = parseFloat(rule.cf);
//           const calculatedCF = ruleCF * userCF;
//           itemCFs.push(calculatedCF);
//         }
//       });

//       // Combine CFs
//       let combinedCF = 0;
//       if (itemCFs.length > 0) {
//         combinedCF = itemCFs[0];
//         for (let i = 1; i < itemCFs.length; i++) {
//           // CFcombine = CFold + CFnew * (1 - CFold)
//           combinedCF = combinedCF + itemCFs[i] * (1 - combinedCF);
//         }
//       }

//       const certaintyPercentage = Math.round(combinedCF * 100);

//       // Parse JSON columns
//       const causes = disease.causes ? JSON.parse(disease.causes) : [];
//       const treatments = disease.treatments ? JSON.parse(disease.treatments) : [];
//       const prevention = disease.prevention ? JSON.parse(disease.prevention) : [];

//       return {
//         id: disease.id,
//         code: disease.code,
//         name: disease.name,
//         latinName: disease.latin_name,
//         description: disease.description,
//         severity: disease.severity,
//         causes,
//         treatments,
//         prevention,
//         certainty: certaintyPercentage,
//         rawCF: combinedCF,
//       };
//     });

//     // Filter diseases that have at least some match (certainty > 0)
//     // Sort by certainty percentage descending, then raw CF descending
//     const sortedResults = results
//       .filter(r => r.certainty > 0)
//       .sort((a, b) => b.certainty - a.certainty || b.rawCF - a.rawCF);

//     // If no matching disease found, default to return the first disease with 0 certainty
//     if (sortedResults.length === 0 && dbDiseases.length > 0) {
//       const fallback = dbDiseases[0];
//       const causes = fallback.causes ? JSON.parse(fallback.causes) : [];
//       const treatments = fallback.treatments ? JSON.parse(fallback.treatments) : [];
//       const prevention = fallback.prevention ? JSON.parse(fallback.prevention) : [];
      
//       sortedResults.push({
//         id: fallback.id,
//         code: fallback.code,
//         name: fallback.name,
//         latinName: fallback.latin_name,
//         description: fallback.description,
//         severity: fallback.severity,
//         causes,
//         treatments,
//         prevention,
//         certainty: 0,
//         rawCF: 0,
//       });
//     }

//     res.json(sortedResults);

//   } catch (error) {
//     console.error('Diagnosis calculation error:', error);
//     res.status(500).json({ message: 'Terjadi kesalahan pada server saat menghitung diagnosa.' });
//   }
// });

// module.exports = router;


// const express = require('express');
// const router = express.Router();
// const pool = require('../db');

// // @route   POST /api/diagnose
// // @desc    Calculate Certainty Factor diagnosis
// router.post('/', async (req, res) => {
//   const { symptoms, region_id } = req.body;

//   if (!symptoms || Object.keys(symptoms).length === 0) {
//     return res.status(400).json({ message: 'Mohon pilih minimal satu gejala untuk diagnosa.' });
//   }

//   if (!region_id) {
//     return res.status(400).json({ message: 'Mohon pilih kecamatan.' });
//   }

//   try {
//     // Fetch all diseases
//     const [dbDiseases] = await pool.query('SELECT * FROM diseases');
    
//     // Fetch all symptoms to create a map
//     const [dbSymptoms] = await pool.query('SELECT id, code FROM symptoms');
    
//     // Fetch all rules
//     const [dbRules] = await pool.query('SELECT * FROM rules');

//     // Create symptom mapping
//     const symptomIdMap = {};
//     dbSymptoms.forEach(s => {
//       symptomIdMap[s.id] = s.id;
//       symptomIdMap[s.code] = s.id;
//     });

//     // Translate input symptoms keys to DB symptom IDs
//     const userSelections = {};
//     Object.entries(symptoms).forEach(([key, val]) => {
//       const dbId = symptomIdMap[key];
//       if (dbId !== undefined) {
//         userSelections[dbId] = parseFloat(val);
//       }
//     });

//     if (Object.keys(userSelections).length === 0) {
//       return res.status(400).json({ message: 'Gejala yang dipilih tidak terdaftar di sistem.' });
//     }

//     // Group rules by disease_id
//     const rulesByDisease = {};
//     dbRules.forEach(rule => {
//       if (!rulesByDisease[rule.disease_id]) {
//         rulesByDisease[rule.disease_id] = [];
//       }
//       rulesByDisease[rule.disease_id].push(rule);
//     });

//     // Calculate CF for each disease
//     const results = dbDiseases.map(disease => {
//       const rules = rulesByDisease[disease.id] || [];
//       const itemCFs = [];

//       rules.forEach(rule => {
//         const userCF = userSelections[rule.symptom_id];
//         if (userCF !== undefined && userCF > 0) {
//           const ruleCF = parseFloat(rule.cf);
//           const calculatedCF = ruleCF * userCF;
//           itemCFs.push(calculatedCF);
//         }
//       });

//       let combinedCF = 0;
//       if (itemCFs.length > 0) {
//         combinedCF = itemCFs[0];
//         for (let i = 1; i < itemCFs.length; i++) {
//           combinedCF = combinedCF + itemCFs[i] * (1 - combinedCF);
//         }
//       }

//       const certaintyPercentage = Math.round(combinedCF * 100);

//       // Parse JSON columns
//       const causes = disease.causes ? JSON.parse(disease.causes) : [];
//       const treatments = disease.treatments ? JSON.parse(disease.treatments) : [];
//       const prevention = disease.prevention ? JSON.parse(disease.prevention) : [];

//       return {
//         id: disease.id,
//         code: disease.code,
//         name: disease.name,
//         latinName: disease.latin_name,
//         description: disease.description,
//         severity: disease.severity,
//         causes,
//         treatments,
//         prevention,
//         certainty: certaintyPercentage,
//         rawCF: combinedCF,
//       };
//     });

//     // Filter and sort results
//     const sortedResults = results
//       .filter(r => r.certainty > 0)
//       .sort((a, b) => b.certainty - a.certainty || b.rawCF - a.rawCF);

//     // Save diagnosis history to database
//     if (sortedResults.length > 0) {
//       const topResult = sortedResults[0];
//       const diseaseId = topResult.id;
//       const certaintyValue = topResult.certainty / 100;

//       // Insert into diagnosis_history
//       await pool.query(
//         'INSERT INTO diagnosis_history (region_id, disease_id, certanity) VALUES (?, ?, ?)',
//         [region_id, diseaseId, certaintyValue]
//       );
//     }

//     res.json(sortedResults);

//   } catch (error) {
//     console.error('Diagnosis calculation error:', error);
//     res.status(500).json({ message: 'Terjadi kesalahan pada server saat menghitung diagnosa.' });
//   }
// });

// module.exports = router;



// const express = require('express');
// const router = express.Router();
// const pool = require('../db');

// // @route   POST /api/diagnose
// // @desc    Calculate Certainty Factor diagnosis
// router.post('/', async (req, res) => {
//   console.log('Received request body:', req.body); // Debugging

//   const { symptoms, region_id } = req.body;

//   // Validasi lebih detail
//   if (!symptoms || Object.keys(symptoms).length === 0) {
//     return res.status(400).json({ 
//       message: 'Mohon pilih minimal satu gejala untuk diagnosa.',
//       details: 'symptoms is empty or missing'
//     });
//   }

//   if (!region_id) {
//     return res.status(400).json({ 
//       message: 'Mohon pilih kecamatan.',
//       details: 'region_id is missing'
//     });
//   }

//   try {
//     // Cek apakah region_id valid
//     const [regionCheck] = await pool.query('SELECT * FROM regions WHERE id = ?', [region_id]);
//     if (regionCheck.length === 0) {
//       return res.status(400).json({ 
//         message: 'Kecamatan tidak ditemukan.',
//         details: `region_id ${region_id} not found`
//       });
//     }

//     // Fetch all diseases
//     const [dbDiseases] = await pool.query('SELECT * FROM diseases');
    
//     // Fetch all symptoms
//     const [dbSymptoms] = await pool.query('SELECT id, code FROM symptoms');
    
//     // Fetch all rules
//     const [dbRules] = await pool.query('SELECT * FROM rules');

//     // Create symptom mapping
//     const symptomIdMap = {};
//     dbSymptoms.forEach(s => {
//       symptomIdMap[s.id] = s.id;
//       if (s.code) {
//         symptomIdMap[s.code] = s.id;
//       }
//     });

//     // Translate input symptoms keys to DB symptom IDs
//     const userSelections = {};
//     Object.entries(symptoms).forEach(([key, val]) => {
//       const dbId = symptomIdMap[key];
//       if (dbId !== undefined) {
//         userSelections[dbId] = parseFloat(val);
//       }
//     });

//     if (Object.keys(userSelections).length === 0) {
//       return res.status(400).json({ 
//         message: 'Gejala yang dipilih tidak terdaftar di sistem.',
//         details: `Available symptoms: ${Object.keys(symptomIdMap).join(', ')}`
//       });
//     }

//     // Group rules by disease_id
//     const rulesByDisease = {};
//     dbRules.forEach(rule => {
//       if (!rulesByDisease[rule.disease_id]) {
//         rulesByDisease[rule.disease_id] = [];
//       }
//       rulesByDisease[rule.disease_id].push(rule);
//     });

//     // Calculate CF for each disease
//     const results = dbDiseases.map(disease => {
//       const rules = rulesByDisease[disease.id] || [];
//       const itemCFs = [];

//       rules.forEach(rule => {
//         const userCF = userSelections[rule.symptom_id];
//         if (userCF !== undefined && userCF > 0) {
//           const ruleCF = parseFloat(rule.cf);
//           const calculatedCF = ruleCF * userCF;
//           itemCFs.push(calculatedCF);
//         }
//       });

//       let combinedCF = 0;
//       if (itemCFs.length > 0) {
//         combinedCF = itemCFs[0];
//         for (let i = 1; i < itemCFs.length; i++) {
//           combinedCF = combinedCF + itemCFs[i] * (1 - combinedCF);
//         }
//       }

//       const certaintyPercentage = Math.round(combinedCF * 100);

//       // Parse JSON columns
//       const causes = disease.causes ? JSON.parse(disease.causes) : [];
//       const treatments = disease.treatments ? JSON.parse(disease.treatments) : [];
//       const prevention = disease.prevention ? JSON.parse(disease.prevention) : [];

//       return {
//         id: disease.id,
//         code: disease.code,
//         name: disease.name,
//         latinName: disease.latin_name,
//         description: disease.description,
//         severity: disease.severity,
//         causes,
//         treatments,
//         prevention,
//         certainty: certaintyPercentage,
//         rawCF: combinedCF,
//       };
//     });

//     // Filter and sort results
//     const sortedResults = results
//       .filter(r => r.certainty > 0)
//       .sort((a, b) => b.certainty - a.certainty || b.rawCF - a.rawCF);

//     // Save diagnosis history
//     if (sortedResults.length > 0) {
//       const topResult = sortedResults[0];
//       const diseaseId = topResult.id;
//       const certaintyValue = topResult.certainty / 100;

//       await pool.query(
//         'INSERT INTO diagnosis_history (region_id, disease_id, certanity) VALUES (?, ?, ?)',
//         [region_id, diseaseId, certaintyValue]
//       );
//     }

//     res.json(sortedResults);

//   } catch (error) {
//     console.error('Diagnosis calculation error:', error);
//     res.status(500).json({ 
//       message: 'Terjadi kesalahan pada server saat menghitung diagnosa.',
//       error: error.message 
//     });
//   }
// });

// module.exports = router;

const express = require('express');
const router = express.Router();
const pool = require('../db');

// @route   POST /api/diagnose
// @desc    Calculate Certainty Factor diagnosis
router.post('/', async (req, res) => {
  console.log('Received request body:', req.body);

  const { symptoms, region_id } = req.body;

  // Validasi lebih detail
  if (!symptoms || Object.keys(symptoms).length === 0) {
    return res.status(400).json({ 
      message: 'Mohon pilih minimal satu gejala untuk diagnosa.',
      details: 'symptoms is empty or missing'
    });
  }

  if (!region_id) {
    return res.status(400).json({ 
      message: 'Mohon pilih kecamatan.',
      details: 'region_id is missing'
    });
  }

  try {
    // Cek apakah region_id valid
    const [regionCheck] = await pool.query('SELECT * FROM regions WHERE id = ?', [region_id]);
    if (regionCheck.length === 0) {
      return res.status(400).json({ 
        message: 'Kecamatan tidak ditemukan.',
        details: `region_id ${region_id} not found`
      });
    }

    // Fetch all diseases
    const [dbDiseases] = await pool.query('SELECT * FROM diseases');
    
    // Fetch all symptoms
    const [dbSymptoms] = await pool.query('SELECT id, code FROM symptoms');
    
    // Fetch all rules
    const [dbRules] = await pool.query('SELECT * FROM rules');

    // Create symptom mapping
    const symptomIdMap = {};
    dbSymptoms.forEach(s => {
      symptomIdMap[s.id] = s.id;
      if (s.code) {
        symptomIdMap[s.code] = s.id;
      }
    });

    // Translate input symptoms keys to DB symptom IDs
    const userSelections = {};
    Object.entries(symptoms).forEach(([key, val]) => {
      const dbId = symptomIdMap[key];
      if (dbId !== undefined) {
        userSelections[dbId] = parseFloat(val);
      }
    });

    if (Object.keys(userSelections).length === 0) {
      return res.status(400).json({ 
        message: 'Gejala yang dipilih tidak terdaftar di sistem.',
        details: `Available symptoms: ${Object.keys(symptomIdMap).join(', ')}`
      });
    }

    // Group rules by disease_id
    const rulesByDisease = {};
    dbRules.forEach(rule => {
      if (!rulesByDisease[rule.disease_id]) {
        rulesByDisease[rule.disease_id] = [];
      }
      rulesByDisease[rule.disease_id].push(rule);
    });

    // Calculate CF for each disease
    const results = dbDiseases.map(disease => {
      const rules = rulesByDisease[disease.id] || [];
      const itemCFs = [];

      rules.forEach(rule => {
        const userCF = userSelections[rule.symptom_id];
        if (userCF !== undefined && userCF > 0) {
          const ruleCF = parseFloat(rule.cf);
          const calculatedCF = ruleCF * userCF;
          itemCFs.push(calculatedCF);
        }
      });

      let combinedCF = 0;
      if (itemCFs.length > 0) {
        combinedCF = itemCFs[0];
        for (let i = 1; i < itemCFs.length; i++) {
          combinedCF = combinedCF + itemCFs[i] * (1 - combinedCF);
        }
      }

      const certaintyPercentage = Math.round(combinedCF * 100);

      // Parse JSON columns
      const causes = disease.causes ? JSON.parse(disease.causes) : [];
      const treatments = disease.treatments ? JSON.parse(disease.treatments) : [];
      const prevention = disease.prevention ? JSON.parse(disease.prevention) : [];

      return {
        id: disease.id,
        code: disease.code,
        name: disease.name,
        latinName: disease.latin_name,
        description: disease.description,
        severity: disease.severity,
        causes,
        treatments,
        prevention,
        certainty: certaintyPercentage,
        rawCF: combinedCF,
      };
    });

    // Filter and sort results
    const sortedResults = results
      .filter(r => r.certainty > 0)
      .sort((a, b) => b.certainty - a.certainty || b.rawCF - a.rawCF);

    // Save diagnosis history (tanpa month)
    if (sortedResults.length > 0) {
      const topResult = sortedResults[0];
      const diseaseId = topResult.id;
      const certaintyValue = topResult.certainty / 100;

      await pool.query(
        'INSERT INTO diagnosis_history (region_id, disease_id, certanity) VALUES (?, ?, ?)',
        [region_id, diseaseId, certaintyValue]
      );
      console.log('✅ Diagnosis saved');
    }

    res.json(sortedResults);

  } catch (error) {
    console.error('Diagnosis calculation error:', error);
    res.status(500).json({ 
      message: 'Terjadi kesalahan pada server saat menghitung diagnosa.',
      error: error.message 
    });
  }
});

module.exports = router;