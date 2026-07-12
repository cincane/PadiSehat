// import { useEffect, useState } from "react";
// import { Link } from "react-router";
// import { motion } from "motion/react";
// import {
//   CheckCircle,
//   AlertTriangle,
//   Leaf,
//   Droplets,
//   Package,
//   Calendar,
//   RotateCcw,
//   Download,
//   Share2,
//   Loader2,
// } from "lucide-react";

// interface Disease {
//   id: string;
//   name: string;
//   latinName: string;
//   certainty: number;
//   description: string;
//   causes: string[];
//   treatments: string[];
//   prevention: string[];
// }

// export function ResultPage() {
//   const [disease, setDisease] = useState<Disease | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const calculateDiagnosis = async () => {
//       const diagnosisData = sessionStorage.getItem("diagnosisData");
//       if (!diagnosisData) {
//         setIsLoading(false);
//         return;
//       }

//       try {
//         const symptoms = JSON.parse(diagnosisData);
//         const response = await fetch("http://localhost:5001/api/diagnose", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({ symptoms }),
//         });

//         if (response.ok) {
//           const data = await response.json();
//           if (data && data.length > 0) {
//             setDisease(data[0]); // highest certainty match
//           } else {
//             setError("Tidak ada penyakit yang cocok dengan gejala yang Anda pilih.");
//           }
//         } else {
//           setError("Gagal menghitung diagnosa dari server.");
//         }
//       } catch (err) {
//         setError("Gagal menghubungi server. Pastikan server backend berjalan.");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     calculateDiagnosis();
//   }, []);

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-primary/5 to-transparent">
//         <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
//         <p className="text-muted-foreground font-display font-medium">
//           Menganalisis Gejala & Menghitung Certainty Factor...
//         </p>
//       </div>
//     );
//   }

//   if (error || !disease) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary/5 to-transparent">
//         <div className="text-center bg-white rounded-3xl p-8 max-w-md border border-primary/10 shadow-xl mx-4">
//           <AlertTriangle className="w-12 h-12 text-chart-5 mx-auto mb-4" />
//           <p className="text-foreground font-semibold text-lg mb-2">Diagnosa Terkendala</p>
//           <p className="text-muted-foreground mb-6 text-sm">
//             {error || "Tidak ada data diagnosa. Silakan lakukan diagnosa terlebih dahulu."}
//           </p>
//           <Link to="/diagnosa">
//             <button className="w-full py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors">
//               Mulai Diagnosa
//             </button>
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const certaintyColor =
//     disease.certainty >= 80
//       ? "text-primary"
//       : disease.certainty >= 60
//       ? "text-chart-4"
//       : "text-chart-5";

//   const certaintyBg =
//     disease.certainty >= 80
//       ? "from-primary to-primary/70"
//       : disease.certainty >= 60
//       ? "from-chart-4 to-chart-4/70"
//       : "from-chart-5 to-chart-5/70";

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-primary/5 to-transparent py-12">
//       <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-12"
//         >
//           <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
//             <CheckCircle className="w-4 h-4 text-primary" />
//             <span className="text-sm font-medium text-primary">
//               Hasil Diagnosa
//             </span>
//           </div>

//           <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
//             Diagnosa Selesai
//           </h1>
//           <p className="text-lg text-muted-foreground">
//             Berikut adalah hasil analisis menggunakan metode Certainty Factor
//           </p>
//         </motion.div>

//         {/* Certainty Card */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.9 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ delay: 0.1, duration: 0.6 }}
//           className={`relative bg-gradient-to-br ${certaintyBg} rounded-[2.5rem] p-10 mb-8 shadow-2xl overflow-hidden`}
//         >
//           <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
//           <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24 blur-3xl"></div>

//           <div className="relative">
//             <div className="flex items-center justify-between mb-8">
//               <div className="flex items-center gap-4">
//                 <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
//                   <Leaf className="w-10 h-10 text-white" strokeWidth={2} />
//                 </div>
//                 <div>
//                   <p className="text-white/80 text-sm mb-1">Penyakit Terdeteksi</p>
//                   <h2 className="font-display font-bold text-3xl text-white">
//                     {disease.name}
//                   </h2>
//                 </div>
//               </div>
//             </div>

//             <div className="grid md:grid-cols-2 gap-6">
//               <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
//                 <p className="text-white/80 text-sm mb-2">Tingkat Keyakinan</p>
//                 <div className="flex items-baseline gap-2">
//                   <span className="font-display font-bold text-6xl text-white">
//                     {disease.certainty}
//                   </span>
//                   <span className="font-display font-semibold text-3xl text-white/80">
//                     %
//                   </span>
//                 </div>

//                 {/* Progress Bar */}
//                 <div className="mt-4 bg-white/20 rounded-full h-3 overflow-hidden">
//                   <motion.div
//                     initial={{ width: 0 }}
//                     animate={{ width: `${disease.certainty}%` }}
//                     transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
//                     className="h-full bg-white rounded-full"
//                   ></motion.div>
//                 </div>
//               </div>

//               <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
//                 <p className="text-white/80 text-sm mb-2">Status</p>
//                 <div className="flex items-center gap-2 mb-3">
//                   {disease.certainty >= 80 ? (
//                     <>
//                       <CheckCircle className="w-6 h-6 text-white" />
//                       <span className="font-display font-semibold text-xl text-white">
//                         Sangat Yakin
//                       </span>
//                     </>
//                   ) : disease.certainty >= 60 ? (
//                     <>
//                       <AlertTriangle className="w-6 h-6 text-white" />
//                       <span className="font-display font-semibold text-xl text-white">
//                         Cukup Yakin
//                       </span>
//                     </>
//                   ) : (
//                     <>
//                       <AlertTriangle className="w-6 h-6 text-white" />
//                       <span className="font-display font-semibold text-xl text-white">
//                         Kurang Yakin
//                       </span>
//                     </>
//                   )}
//                 </div>
//                 <p className="text-white/70 text-sm">
//                   Hasil diagnosa berdasarkan gejala yang Anda pilih
//                 </p>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Disease Information */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="bg-white rounded-3xl p-8 mb-6 border border-primary/10 shadow-lg"
//         >
//           <h3 className="font-display font-semibold text-2xl text-foreground mb-4 flex items-center gap-3">
//             <div className="p-2 bg-primary/10 rounded-xl">
//               <Leaf className="w-6 h-6 text-primary" />
//             </div>
//             Tentang Penyakit
//           </h3>
//           <p className="text-muted-foreground leading-relaxed">
//             {disease.description}
//           </p>
//         </motion.div>

//         <div className="grid md:grid-cols-2 gap-6 mb-8">
//           {/* Causes */}
//           <motion.div
//             initial={{ opacity: 0, x: -20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.3 }}
//             className="bg-white rounded-3xl p-8 border border-primary/10 shadow-lg"
//           >
//             <h3 className="font-display font-semibold text-xl text-foreground mb-6 flex items-center gap-3">
//               <div className="p-2 bg-chart-5/10 rounded-xl">
//                 <AlertTriangle className="w-5 h-5 text-chart-5" />
//               </div>
//               Penyebab
//             </h3>
//             <ul className="space-y-3">
//               {disease.causes.map((cause, index) => (
//                 <motion.li
//                   key={index}
//                   initial={{ opacity: 0, x: -10 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.4 + index * 0.05 }}
//                   className="flex items-start gap-3 text-muted-foreground"
//                 >
//                   <div className="mt-1 w-1.5 h-1.5 rounded-full bg-chart-5 flex-shrink-0"></div>
//                   <span>{cause}</span>
//                 </motion.li>
//               ))}
//             </ul>
//           </motion.div>

//           {/* Prevention */}
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: 0.3 }}
//             className="bg-white rounded-3xl p-8 border border-primary/10 shadow-lg"
//           >
//             <h3 className="font-display font-semibold text-xl text-foreground mb-6 flex items-center gap-3">
//               <div className="p-2 bg-primary/10 rounded-xl">
//                 <Calendar className="w-5 h-5 text-primary" />
//               </div>
//               Pencegahan
//             </h3>
//             <ul className="space-y-3">
//               {disease.prevention.map((item, index) => (
//                 <motion.li
//                   key={index}
//                   initial={{ opacity: 0, x: 10 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: 0.4 + index * 0.05 }}
//                   className="flex items-start gap-3 text-muted-foreground"
//                 >
//                   <div className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
//                   <span>{item}</span>
//                 </motion.li>
//               ))}
//             </ul>
//           </motion.div>
//         </div>

//         {/* Treatments */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.4 }}
//           className="bg-gradient-to-br from-primary/5 to-secondary/10 rounded-3xl p-8 mb-8 border border-primary/10"
//         >
//           <h3 className="font-display font-semibold text-2xl text-foreground mb-6 flex items-center gap-3">
//             <div className="p-2 bg-primary/10 rounded-xl">
//               <Package className="w-6 h-6 text-primary" />
//             </div>
//             Rekomendasi Penanganan
//           </h3>
//           <div className="grid gap-4">
//             {disease.treatments.map((treatment, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.5 + index * 0.05 }}
//                 className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-primary/10"
//               >
//                 <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
//                   <span className="font-display font-semibold text-primary">
//                     {index + 1}
//                   </span>
//                 </div>
//                 <p className="text-foreground pt-0.5">{treatment}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Actions */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.5 }}
//           className="flex flex-col sm:flex-row gap-4"
//         >
//           <Link to="/diagnosa" className="flex-1">
//             <button className="w-full group px-8 py-5 bg-primary text-white rounded-2xl font-display font-semibold text-lg shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-3">
//               <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
//               <span>Diagnosa Ulang</span>
//             </button>
//           </Link>

        
//         </motion.div>
//       </div>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  CheckCircle,
  AlertTriangle,
  Leaf,
  Package,
  Calendar,
  RotateCcw,
  Loader2,
} from "lucide-react";

interface Disease {
  id: string;
  name: string;
  latinName: string;
  certainty: number;
  description: string;
  causes: string[];
  treatments: string[];
  prevention: string[];
}

export function ResultPage() {
  const [disease, setDisease] = useState<Disease | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const calculateDiagnosis = async () => {
      // 🔥 PERBAIKAN: Baca dari key yang benar
      const diagnosisResults = sessionStorage.getItem("diagnosisResults");
      const selectedSymptoms = sessionStorage.getItem("selectedSymptoms");
      const selectedRegion = sessionStorage.getItem("selectedRegion");
      
      console.log("📥 diagnosisResults:", diagnosisResults);
      console.log("📥 selectedSymptoms:", selectedSymptoms);
      console.log("📥 selectedRegion:", selectedRegion);

      // Jika sudah ada results di sessionStorage, gunakan langsung
      if (diagnosisResults) {
        try {
          const results = JSON.parse(diagnosisResults);
          console.log("✅ Using cached results:", results);
          
          if (results && results.length > 0) {
            setDisease(results[0]);
            setIsLoading(false);
            return;
          }
        } catch (err) {
          console.error("Error parsing cached results:", err);
        }
      }

      // Jika tidak ada results atau parsing gagal, coba ambil dari symptoms
      if (!selectedSymptoms) {
        setIsLoading(false);
        setError("Tidak ada data diagnosa. Silakan lakukan diagnosa terlebih dahulu.");
        return;
      }

      try {
        const symptoms = JSON.parse(selectedSymptoms);
        const regionId = selectedRegion || "1";

        console.log("📤 Sending to API:", { symptoms, region_id: regionId });

        const response = await fetch("http://localhost:5001/api/diagnose", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            symptoms: symptoms,
            region_id: regionId
          }),
        });

        console.log("📥 Response status:", response.status);

        if (response.ok) {
          const data = await response.json();
          console.log("✅ Results:", data);
          
          // Simpan hasil ke sessionStorage
          sessionStorage.setItem("diagnosisResults", JSON.stringify(data));
          
          if (data && data.length > 0) {
            setDisease(data[0]); // highest certainty match
          } else {
            setError("Tidak ada penyakit yang cocok dengan gejala yang Anda pilih.");
          }
        } else {
          const errorData = await response.json();
          console.error("❌ Error response:", errorData);
          setError(errorData.message || "Gagal menghitung diagnosa dari server.");
        }
      } catch (err) {
        console.error("❌ Error:", err);
        setError("Gagal menghubungi server. Pastikan server backend berjalan.");
      } finally {
        setIsLoading(false);
      }
    };

    calculateDiagnosis();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-primary/5 to-transparent">
        <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
        <p className="text-muted-foreground font-display font-medium">
          Menganalisis Gejala & Menghitung Certainty Factor...
        </p>
      </div>
    );
  }

  if (error || !disease) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary/5 to-transparent">
        <div className="text-center bg-white rounded-3xl p-8 max-w-md border border-primary/10 shadow-xl mx-4">
          <AlertTriangle className="w-12 h-12 text-chart-5 mx-auto mb-4" />
          <p className="text-foreground font-semibold text-lg mb-2">Diagnosa Terkendala</p>
          <p className="text-muted-foreground mb-6 text-sm">
            {error || "Tidak ada data diagnosa. Silakan lakukan diagnosa terlebih dahulu."}
          </p>
          <Link to="/diagnosa">
            <button className="w-full py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors">
              Mulai Diagnosa
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const certaintyBg =
    disease.certainty >= 80
      ? "from-primary to-primary/70"
      : disease.certainty >= 60
      ? "from-chart-4 to-chart-4/70"
      : "from-chart-5 to-chart-5/70";

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-transparent py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <CheckCircle className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Hasil Diagnosa
            </span>
          </div>

          <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Diagnosa Selesai
          </h1>
          <p className="text-lg text-muted-foreground">
            Berikut adalah hasil analisis menggunakan metode Certainty Factor
          </p>
        </motion.div>

        {/* Certainty Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className={`relative bg-gradient-to-br ${certaintyBg} rounded-[2.5rem] p-10 mb-8 shadow-2xl overflow-hidden`}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24 blur-3xl"></div>

          <div className="relative">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl">
                  <Leaf className="w-10 h-10 text-white" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-white/80 text-sm mb-1">Penyakit Terdeteksi</p>
                  <h2 className="font-display font-bold text-3xl text-white">
                    {disease.name}
                  </h2>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <p className="text-white/80 text-sm mb-2">Tingkat Keyakinan</p>
                <div className="flex items-baseline gap-2">
                  <span className="font-display font-bold text-6xl text-white">
                    {disease.certainty}
                  </span>
                  <span className="font-display font-semibold text-3xl text-white/80">
                    %
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="mt-4 bg-white/20 rounded-full h-3 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${disease.certainty}%` }}
                    transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
                    className="h-full bg-white rounded-full"
                  ></motion.div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <p className="text-white/80 text-sm mb-2">Status</p>
                <div className="flex items-center gap-2 mb-3">
                  {disease.certainty >= 80 ? (
                    <>
                      <CheckCircle className="w-6 h-6 text-white" />
                      <span className="font-display font-semibold text-xl text-white">
                        Sangat Yakin
                      </span>
                    </>
                  ) : disease.certainty >= 60 ? (
                    <>
                      <AlertTriangle className="w-6 h-6 text-white" />
                      <span className="font-display font-semibold text-xl text-white">
                        Cukup Yakin
                      </span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-6 h-6 text-white" />
                      <span className="font-display font-semibold text-xl text-white">
                        Kurang Yakin
                      </span>
                    </>
                  )}
                </div>
                <p className="text-white/70 text-sm">
                  Hasil diagnosa berdasarkan gejala yang Anda pilih
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Disease Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-8 mb-6 border border-primary/10 shadow-lg"
        >
          <h3 className="font-display font-semibold text-2xl text-foreground mb-4 flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <Leaf className="w-6 h-6 text-primary" />
            </div>
            Tentang Penyakit
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            {disease.description}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Causes */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-8 border border-primary/10 shadow-lg"
          >
            <h3 className="font-display font-semibold text-xl text-foreground mb-6 flex items-center gap-3">
              <div className="p-2 bg-chart-5/10 rounded-xl">
                <AlertTriangle className="w-5 h-5 text-chart-5" />
              </div>
              Penyebab
            </h3>
            <ul className="space-y-3">
              {disease.causes.map((cause, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-chart-5 flex-shrink-0"></div>
                  <span>{cause}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Prevention */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl p-8 border border-primary/10 shadow-lg"
          >
            <h3 className="font-display font-semibold text-xl text-foreground mb-6 flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              Pencegahan
            </h3>
            <ul className="space-y-3">
              {disease.prevention.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  className="flex items-start gap-3 text-muted-foreground"
                >
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0"></div>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Treatments */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-primary/5 to-secondary/10 rounded-3xl p-8 mb-8 border border-primary/10"
        >
          <h3 className="font-display font-semibold text-2xl text-foreground mb-6 flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-xl">
              <Package className="w-6 h-6 text-primary" />
            </div>
            Rekomendasi Penanganan
          </h3>
          <div className="grid gap-4">
            {disease.treatments.map((treatment, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-primary/10"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="font-display font-semibold text-primary">
                    {index + 1}
                  </span>
                </div>
                <p className="text-foreground pt-0.5">{treatment}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link to="/diagnosa" className="flex-1">
            <button className="w-full group px-8 py-5 bg-primary text-white rounded-2xl font-display font-semibold text-lg shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-3">
              <RotateCcw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
              <span>Diagnosa Ulang</span>
            </button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}