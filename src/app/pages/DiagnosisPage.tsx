// import { useState } from "react";
// import { useNavigate } from "react-router";
// import { motion, AnimatePresence } from "motion/react";
// import {
//   Leaf,
//   Droplets,
//   Bug,
//   Wind,
//   Sparkles,
//   AlertCircle,
//   ChevronRight,
//   Loader2
// } from "lucide-react";

// interface Symptom {
//   id: string;
//   name: string;
//   description: string;
//   icon: React.ElementType;
//   category: string;
// }

// import { useEffect } from "react";

// interface Symptom {
//   id: string;
//   code: string;
//   name: string;
//   description: string;
//   category: string;
// }

// const getSymptomIcon = (category: string) => {
//   switch (category) {
//     case "visual":
//       return Leaf;
//     case "hama":
//       return Bug;
//     case "kondisi":
//       return Wind;
//     default:
//       return AlertCircle;
//   }
// };

// const confidenceLevels = [
//   { value: 0, label: "Tidak Yakin" },
//   { value: 0.20, label: "Hampir Mungkin" },
//   { value: 0.40, label: "Mungkin" },
//   { value: 0.60, label: "Kemungkinan Besar" },
//   { value: 0.80, label: "Hampir Pasti" },
//   { value: 1, label: "Pasti" },
// ];

// export function DiagnosisPage() {
//   const navigate = useNavigate();
//   const [symptoms, setSymptoms] = useState<Symptom[]>([]);
//   const [selectedSymptoms, setSelectedSymptoms] = useState<Record<string, number>>({});
//   const [isLoading, setIsLoading] = useState(true);
//   const [isProcessing, setIsProcessing] = useState(false);

//   useEffect(() => {
//     const fetchSymptoms = async () => {
//       try {
//         const response = await fetch("http://localhost:5001/api/symptoms");
//         if (response.ok) {
//           const data = await response.json();
//           setSymptoms(data);
//         }
//       } catch (err) {
//         console.error("Gagal memuat gejala:", err);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchSymptoms();
//   }, []);

//   const handleSymptomToggle = (symptomId: string) => {
//     setSelectedSymptoms((prev) => {
//       const newState = { ...prev };
//       if (newState[symptomId] !== undefined) {
//         delete newState[symptomId];
//       } else {
//         newState[symptomId] = 0.5;
//       }
//       return newState;
//     });
//   };

//   const handleConfidenceChange = (symptomId: string, value: number) => {
//     setSelectedSymptoms((prev) => ({
//       ...prev,
//       [symptomId]: value,
//     }));
//   };

//   const handleSubmit = async () => {
//     if (Object.keys(selectedSymptoms).length === 0) {
//       alert("Mohon pilih minimal satu gejala");
//       return;
//     }

//     setIsProcessing(true);

//     // Simulate processing for premium micro-interaction feeling
//     await new Promise((resolve) => setTimeout(resolve, 1500));

//     // Store data for result page
//     sessionStorage.setItem("diagnosisData", JSON.stringify(selectedSymptoms));

//     navigate("/hasil");
//   };

//   const selectedCount = Object.keys(selectedSymptoms).length;

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-primary/5 to-transparent py-12">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-12"
//         >
//           <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
//             <Leaf className="w-4 h-4 text-primary" />
//             <span className="text-sm font-medium text-primary">
//               Diagnosa Penyakit
//             </span>
//           </div>

//           <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
//             Pilih Gejala yang Terlihat
//           </h1>
//           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//             Centang gejala yang Anda lihat pada tanaman padi, lalu atur tingkat
//             keyakinan untuk setiap gejala
//           </p>
//         </motion.div>

//         {/* Progress Info */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           className="bg-white rounded-2xl p-6 mb-8 border border-primary/10 shadow-lg"
//         >
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-muted-foreground mb-1">
//                 Gejala Terpilih
//               </p>
//               <p className="font-display font-bold text-3xl text-primary">
//                 {selectedCount}
//               </p>
//             </div>
//             <div className="flex items-center gap-2 text-sm text-muted-foreground">
//               <AlertCircle className="w-4 h-4" />
//               <span>Pilih minimal 1 gejala</span>
//             </div>
//           </div>
//         </motion.div>

//         {/* Symptoms List */}
//         {isLoading ? (
//           <div className="flex flex-col items-center justify-center py-20 bg-white/80 backdrop-blur-md rounded-2xl border border-primary/10 shadow-lg">
//             <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
//             <p className="text-muted-foreground font-display font-medium">
//               Memuat daftar gejala...
//             </p>
//           </div>
//         ) : (
//           <div className="space-y-4 mb-8">
//             {symptoms.map((symptom, index) => {
//               const isSelected = selectedSymptoms[symptom.id] !== undefined;
//               const confidence = selectedSymptoms[symptom.id] || 0.5;
//               const Icon = getSymptomIcon(symptom.category);

//               return (
//                 <motion.div
//                   key={symptom.id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: index * 0.03, duration: 0.4 }}
//                   className="group"
//                 >
//                   <div
//                     className={`bg-white rounded-2xl p-6 border-2 transition-all cursor-pointer ${
//                       isSelected
//                         ? "border-primary shadow-lg shadow-primary/10"
//                         : "border-primary/10 hover:border-primary/30 hover:shadow-md"
//                     }`}
//                     onClick={() => handleSymptomToggle(symptom.id)}
//                   >
//                     <div className="flex items-start gap-4">
//                       {/* Checkbox */}
//                       <div className="mt-1">
//                         <div
//                           className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all ${
//                             isSelected
//                               ? "bg-primary border-primary"
//                               : "border-primary/30 group-hover:border-primary/50"
//                           }`}
//                         >
//                           {isSelected && (
//                             <motion.svg
//                               initial={{ scale: 0 }}
//                               animate={{ scale: 1 }}
//                               className="w-4 h-4 text-white"
//                               fill="none"
//                               stroke="currentColor"
//                               viewBox="0 0 24 24"
//                             >
//                               <path
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                                 strokeWidth={3}
//                                 d="M5 13l4 4L19 7"
//                               />
//                             </motion.svg>
//                           )}
//                         </div>
//                       </div>

//                       {/* Icon and Content */}
//                       <div className="flex-1">
//                         <div className="flex items-start gap-3 mb-3">
//                           <div className={`p-3 rounded-xl transition-colors ${
//                             isSelected ? "bg-primary/10" : "bg-muted"
//                           }`}>
//                             <Icon className={`w-6 h-6 ${
//                               isSelected ? "text-primary" : "text-muted-foreground"
//                             }`} strokeWidth={2} />
//                           </div>

//                           <div className="flex-1">
//                             <h3 className="font-display font-semibold text-lg text-foreground mb-1">
//                               {symptom.name}
//                             </h3>
//                             <p className="text-sm text-muted-foreground">
//                               {symptom.description}
//                             </p>
//                           </div>
//                         </div>

//                         {/* Confidence Slider */}
//                         <AnimatePresence>
//                           {isSelected && (
//                             <motion.div
//                               initial={{ opacity: 0, height: 0 }}
//                               animate={{ opacity: 1, height: "auto" }}
//                               exit={{ opacity: 0, height: 0 }}
//                               transition={{ duration: 0.3 }}
//                               className="pt-4 border-t border-primary/10"
//                               onClick={(e) => e.stopPropagation()}
//                             >
//                               <label className="block text-sm font-medium text-foreground mb-3">
//                                 Tingkat Keyakinan: <span className="text-primary font-semibold">
//                                   {confidenceLevels.find(l => l.value === confidence)?.label}
//                                 </span>
//                               </label>

//                               <div className="space-y-3">
//                                 <input
//                                   type="range"
//                                   min="0"
//                                   max="1"
//                                   step="0.20"
//                                   value={confidence}
//                                   onChange={(e) =>
//                                     handleConfidenceChange(
//                                       symptom.id,
//                                       parseFloat(e.target.value)
//                                     )
//                                   }
//                                   className="w-full h-3 bg-primary/10 rounded-full appearance-none cursor-pointer
//                                     [&::-webkit-slider-thumb]:appearance-none
//                                     [&::-webkit-slider-thumb]:w-6
//                                     [&::-webkit-slider-thumb]:h-6
//                                     [&::-webkit-slider-thumb]:rounded-full
//                                     [&::-webkit-slider-thumb]:bg-primary
//                                     [&::-webkit-slider-thumb]:shadow-lg
//                                     [&::-webkit-slider-thumb]:cursor-pointer
//                                     [&::-webkit-slider-thumb]:transition-all
//                                     [&::-webkit-slider-thumb]:hover:scale-110
//                                     [&::-moz-range-thumb]:w-6
//                                     [&::-moz-range-thumb]:h-6
//                                     [&::-moz-range-thumb]:rounded-full
//                                     [&::-moz-range-thumb]:bg-primary
//                                     [&::-moz-range-thumb]:border-0
//                                     [&::-moz-range-thumb]:shadow-lg
//                                     [&::-moz-range-thumb]:cursor-pointer"
//                                 />

//                                 <div className="flex justify-between text-xs text-muted-foreground">
//                                   {confidenceLevels.map((level) => (
//                                     <button
//                                       key={level.value}
//                                       type="button"
//                                       onClick={() =>
//                                         handleConfidenceChange(symptom.id, level.value)
//                                       }
//                                       className={`px-2 py-1 rounded-lg transition-colors ${
//                                         confidence === level.value
//                                           ? "bg-primary/10 text-primary font-medium"
//                                           : "hover:bg-muted"
//                                       }`}
//                                     >
//                                       {level.label}
//                                     </button>
//                                   ))}
//                                 </div>
//                               </div>
//                             </motion.div>
//                           )}
//                         </AnimatePresence>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </div>
//         )}

//         {/* Submit Button */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3 }}
//           className="sticky bottom-6 z-10"
//         >
//           <button
//             onClick={handleSubmit}
//             disabled={selectedCount === 0 || isProcessing}
//             className={`group w-full py-6 rounded-2xl font-display font-semibold text-lg shadow-xl transition-all flex items-center justify-center gap-3 ${
//               selectedCount === 0 || isProcessing
//                 ? "bg-muted text-muted-foreground cursor-not-allowed"
//                 : "bg-primary text-white hover:bg-primary/90 hover:shadow-2xl hover:-translate-y-1"
//             }`}
//           >
//             {isProcessing ? (
//               <>
//                 <Loader2 className="w-6 h-6 animate-spin" />
//                 <span>Memproses Diagnosa...</span>
//               </>
//             ) : (
//               <>
//                 <span>Proses Diagnosa</span>
//                 <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
//               </>
//             )}
//           </button>
//         </motion.div>
//       </div>
//     </div>
//   );
// }



// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router";
// import { motion, AnimatePresence } from "motion/react";
// import {
//   Leaf,
//   Droplets,
//   Bug,
//   Wind,
//   Sparkles,
//   AlertCircle,
//   ChevronRight,
//   Loader2,
//   MapPin
// } from "lucide-react";

// interface Symptom {
//   id: string;
//   code: string;
//   name: string;
//   description: string;
//   category: string;
// }

// interface Region {
//   id: string;
//   name: string;
// }

// const getSymptomIcon = (category: string) => {
//   switch (category) {
//     case "visual":
//       return Leaf;
//     case "hama":
//       return Bug;
//     case "kondisi":
//       return Wind;
//     default:
//       return AlertCircle;
//   }
// };

// const confidenceLevels = [
//   { value: 0, label: "Tidak Yakin" },
//   { value: 0.20, label: "Hampir Mungkin" },
//   { value: 0.40, label: "Mungkin" },
//   { value: 0.60, label: "Kemungkinan Besar" },
//   { value: 0.80, label: "Hampir Pasti" },
//   { value: 1, label: "Pasti" },
// ];

// export function DiagnosisPage() {
//   const navigate = useNavigate();
//   const [symptoms, setSymptoms] = useState<Symptom[]>([]);
//   const [regions, setRegions] = useState<Region[]>([]);
//   const [selectedRegion, setSelectedRegion] = useState<string>("");
//   const [selectedSymptoms, setSelectedSymptoms] = useState<Record<string, number>>({});
//   const [isLoading, setIsLoading] = useState(true);
//   const [isProcessing, setIsProcessing] = useState(false);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [symptomsRes, regionsRes] = await Promise.all([
//           fetch("http://localhost:5001/api/symptoms"),
//           fetch("http://localhost:5001/api/regions")
//         ]);

//         if (symptomsRes.ok) {
//           const symptomsData = await symptomsRes.json();
//           setSymptoms(symptomsData);
//         }

//         if (regionsRes.ok) {
//           const regionsData = await regionsRes.json();
//           setRegions(regionsData);
//           if (regionsData.length > 0) {
//             setSelectedRegion(regionsData[0].id);
//           }
//         }
//       } catch (err) {
//         console.error("Gagal memuat data:", err);
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   const handleSymptomToggle = (symptomId: string) => {
//     setSelectedSymptoms((prev) => {
//       const newState = { ...prev };
//       if (newState[symptomId] !== undefined) {
//         delete newState[symptomId];
//       } else {
//         newState[symptomId] = 0.5;
//       }
//       return newState;
//     });
//   };

//   const handleConfidenceChange = (symptomId: string, value: number) => {
//     setSelectedSymptoms((prev) => ({
//       ...prev,
//       [symptomId]: value,
//     }));
//   };

//   const handleSubmit = async () => {
//     if (Object.keys(selectedSymptoms).length === 0) {
//       alert("Mohon pilih minimal satu gejala");
//       return;
//     }

//     if (!selectedRegion) {
//       alert("Mohon pilih kecamatan");
//       return;
//     }

//     setIsProcessing(true);

//     try {
//       const response = await fetch("http://localhost:5001/api/diagnose", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           symptoms: selectedSymptoms,
//           region_id: selectedRegion
//         }),
//       });

//       if (response.ok) {
//         const results = await response.json();
//         // Store data for result page
//         sessionStorage.setItem("diagnosisData", JSON.stringify({
//           symptoms: selectedSymptoms,
//           region_id: selectedRegion,
//           results: results
//         }));
//         navigate("/hasil");
//       } else {
//         const error = await response.json();
//         alert(error.message || "Terjadi kesalahan saat memproses diagnosa");
//       }
//     } catch (err) {
//       console.error("Error:", err);
//       alert("Gagal menghubungi server");
//     } finally {
//       setIsProcessing(false);
//     }
//   };

//   const selectedCount = Object.keys(selectedSymptoms).length;

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-primary/5 to-transparent py-12">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-center mb-12"
//         >
//           <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
//             <Leaf className="w-4 h-4 text-primary" />
//             <span className="text-sm font-medium text-primary">
//               Diagnosa Penyakit
//             </span>
//           </div>

//           <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
//             Pilih Gejala yang Terlihat
//           </h1>
//           <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
//             Centang gejala yang Anda lihat pada tanaman padi, lalu atur tingkat
//             keyakinan untuk setiap gejala
//           </p>
//         </motion.div>

//         {/* Region Selection */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           className="bg-white rounded-2xl p-6 mb-8 border border-primary/10 shadow-lg"
//         >
//           <div className="flex items-center gap-4">
//             <div className="flex-1">
//               <label className="block text-sm font-semibold text-foreground mb-2">
//                 <div className="flex items-center gap-2">
//                   <MapPin className="w-4 h-4 text-primary" />
//                   <span>Pilih Kecamatan</span>
//                 </div>
//               </label>
//               <select
//                 value={selectedRegion}
//                 onChange={(e) => setSelectedRegion(e.target.value)}
//                 className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
//                 disabled={isLoading}
//               >
//                 {regions.map((region) => (
//                   <option key={region.id} value={region.id}>
//                     {region.name}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>
//         </motion.div>

//         {/* Progress Info */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           className="bg-white rounded-2xl p-6 mb-8 border border-primary/10 shadow-lg"
//         >
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm text-muted-foreground mb-1">
//                 Gejala Terpilih
//               </p>
//               <p className="font-display font-bold text-3xl text-primary">
//                 {selectedCount}
//               </p>
//             </div>
//             <div className="flex items-center gap-2 text-sm text-muted-foreground">
//               <AlertCircle className="w-4 h-4" />
//               <span>Pilih minimal 1 gejala</span>
//             </div>
//           </div>
//         </motion.div>

//         {/* Symptoms List */}
//         {isLoading ? (
//           <div className="flex flex-col items-center justify-center py-20 bg-white/80 backdrop-blur-md rounded-2xl border border-primary/10 shadow-lg">
//             <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
//             <p className="text-muted-foreground font-display font-medium">
//               Memuat daftar gejala...
//             </p>
//           </div>
//         ) : (
//           <div className="space-y-4 mb-8">
//             {symptoms.map((symptom, index) => {
//               const isSelected = selectedSymptoms[symptom.id] !== undefined;
//               const confidence = selectedSymptoms[symptom.id] || 0.5;
//               const Icon = getSymptomIcon(symptom.category);

//               return (
//                 <motion.div
//                   key={symptom.id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ delay: index * 0.03, duration: 0.4 }}
//                   className="group"
//                 >
//                   <div
//                     className={`bg-white rounded-2xl p-6 border-2 transition-all cursor-pointer ${
//                       isSelected
//                         ? "border-primary shadow-lg shadow-primary/10"
//                         : "border-primary/10 hover:border-primary/30 hover:shadow-md"
//                     }`}
//                     onClick={() => handleSymptomToggle(symptom.id)}
//                   >
//                     <div className="flex items-start gap-4">
//                       {/* Checkbox */}
//                       <div className="mt-1">
//                         <div
//                           className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all ${
//                             isSelected
//                               ? "bg-primary border-primary"
//                               : "border-primary/30 group-hover:border-primary/50"
//                           }`}
//                         >
//                           {isSelected && (
//                             <motion.svg
//                               initial={{ scale: 0 }}
//                               animate={{ scale: 1 }}
//                               className="w-4 h-4 text-white"
//                               fill="none"
//                               stroke="currentColor"
//                               viewBox="0 0 24 24"
//                             >
//                               <path
//                                 strokeLinecap="round"
//                                 strokeLinejoin="round"
//                                 strokeWidth={3}
//                                 d="M5 13l4 4L19 7"
//                               />
//                             </motion.svg>
//                           )}
//                         </div>
//                       </div>

//                       {/* Icon and Content */}
//                       <div className="flex-1">
//                         <div className="flex items-start gap-3 mb-3">
//                           <div className={`p-3 rounded-xl transition-colors ${
//                             isSelected ? "bg-primary/10" : "bg-muted"
//                           }`}>
//                             <Icon className={`w-6 h-6 ${
//                               isSelected ? "text-primary" : "text-muted-foreground"
//                             }`} strokeWidth={2} />
//                           </div>

//                           <div className="flex-1">
//                             <h3 className="font-display font-semibold text-lg text-foreground mb-1">
//                               {symptom.name}
//                             </h3>
//                             <p className="text-sm text-muted-foreground">
//                               {symptom.description}
//                             </p>
//                           </div>
//                         </div>

//                         {/* Confidence Slider */}
//                         <AnimatePresence>
//                           {isSelected && (
//                             <motion.div
//                               initial={{ opacity: 0, height: 0 }}
//                               animate={{ opacity: 1, height: "auto" }}
//                               exit={{ opacity: 0, height: 0 }}
//                               transition={{ duration: 0.3 }}
//                               className="pt-4 border-t border-primary/10"
//                               onClick={(e) => e.stopPropagation()}
//                             >
//                               <label className="block text-sm font-medium text-foreground mb-3">
//                                 Tingkat Keyakinan: <span className="text-primary font-semibold">
//                                   {confidenceLevels.find(l => l.value === confidence)?.label}
//                                 </span>
//                               </label>

//                               <div className="space-y-3">
//                                 <input
//                                   type="range"
//                                   min="0"
//                                   max="1"
//                                   step="0.20"
//                                   value={confidence}
//                                   onChange={(e) =>
//                                     handleConfidenceChange(
//                                       symptom.id,
//                                       parseFloat(e.target.value)
//                                     )
//                                   }
//                                   className="w-full h-3 bg-primary/10 rounded-full appearance-none cursor-pointer
//                                     [&::-webkit-slider-thumb]:appearance-none
//                                     [&::-webkit-slider-thumb]:w-6
//                                     [&::-webkit-slider-thumb]:h-6
//                                     [&::-webkit-slider-thumb]:rounded-full
//                                     [&::-webkit-slider-thumb]:bg-primary
//                                     [&::-webkit-slider-thumb]:shadow-lg
//                                     [&::-webkit-slider-thumb]:cursor-pointer
//                                     [&::-webkit-slider-thumb]:transition-all
//                                     [&::-webkit-slider-thumb]:hover:scale-110
//                                     [&::-moz-range-thumb]:w-6
//                                     [&::-moz-range-thumb]:h-6
//                                     [&::-moz-range-thumb]:rounded-full
//                                     [&::-moz-range-thumb]:bg-primary
//                                     [&::-moz-range-thumb]:border-0
//                                     [&::-moz-range-thumb]:shadow-lg
//                                     [&::-moz-range-thumb]:cursor-pointer"
//                                 />

//                                 <div className="flex justify-between text-xs text-muted-foreground">
//                                   {confidenceLevels.map((level) => (
//                                     <button
//                                       key={level.value}
//                                       type="button"
//                                       onClick={() =>
//                                         handleConfidenceChange(symptom.id, level.value)
//                                       }
//                                       className={`px-2 py-1 rounded-lg transition-colors ${
//                                         confidence === level.value
//                                           ? "bg-primary/10 text-primary font-medium"
//                                           : "hover:bg-muted"
//                                       }`}
//                                     >
//                                       {level.label}
//                                     </button>
//                                   ))}
//                                 </div>
//                               </div>
//                             </motion.div>
//                           )}
//                         </AnimatePresence>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </div>
//         )}

//         {/* Submit Button */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3 }}
//           className="sticky bottom-6 z-10"
//         >
//           <button
//             onClick={handleSubmit}
//             disabled={selectedCount === 0 || isProcessing || !selectedRegion}
//             className={`group w-full py-6 rounded-2xl font-display font-semibold text-lg shadow-xl transition-all flex items-center justify-center gap-3 ${
//               selectedCount === 0 || isProcessing || !selectedRegion
//                 ? "bg-muted text-muted-foreground cursor-not-allowed"
//                 : "bg-primary text-white hover:bg-primary/90 hover:shadow-2xl hover:-translate-y-1"
//             }`}
//           >
//             {isProcessing ? (
//               <>
//                 <Loader2 className="w-6 h-6 animate-spin" />
//                 <span>Memproses Diagnosa...</span>
//               </>
//             ) : (
//               <>
//                 <span>Proses Diagnosa</span>
//                 <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
//               </>
//             )}
//           </button>
//         </motion.div>
//       </div>
//     </div>
//   );
// }




import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Leaf,
  Bug,
  Wind,
  AlertCircle,
  ChevronRight,
  Loader2,
  MapPin
} from "lucide-react";

interface Symptom {
  id: string;
  code: string;
  name: string;
  description: string;
  category: string;
}

interface Region {
  id: string;
  name: string;
}

const getSymptomIcon = (category: string) => {
  switch (category) {
    case "visual":
      return Leaf;
    case "hama":
      return Bug;
    case "kondisi":
      return Wind;
    default:
      return AlertCircle;
  }
};

const confidenceLevels = [
  { value: 0, label: "Tidak Yakin" },
  { value: 0.20, label: "Hampir Mungkin" },
  { value: 0.40, label: "Mungkin" },
  { value: 0.60, label: "Kemungkinan Besar" },
  { value: 0.80, label: "Hampir Pasti" },
  { value: 1, label: "Pasti" },
];

export function DiagnosisPage() {
  const navigate = useNavigate();
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [regions, setRegions] = useState<Region[]>([]);
  const [selectedRegion, setSelectedRegion] = useState<string>("");
  const [selectedSymptoms, setSelectedSymptoms] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [symptomsRes, regionsRes] = await Promise.all([
          fetch("http://localhost:5001/api/symptoms"),
          fetch("http://localhost:5001/api/regions")
        ]);

        if (symptomsRes.ok) {
          const symptomsData = await symptomsRes.json();
          setSymptoms(symptomsData);
        }

        if (regionsRes.ok) {
          const regionsData = await regionsRes.json();
          setRegions(regionsData);
          if (regionsData.length > 0) {
            setSelectedRegion(regionsData[0].id);
          }
        }
      } catch (err) {
        console.error("Gagal memuat data:", err);
        setError("Gagal memuat data. Silakan refresh halaman.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSymptomToggle = (symptomId: string) => {
    setSelectedSymptoms((prev) => {
      const newState = { ...prev };
      if (newState[symptomId] !== undefined) {
        delete newState[symptomId];
      } else {
        newState[symptomId] = 0.5;
      }
      return newState;
    });
  };

  const handleConfidenceChange = (symptomId: string, value: number) => {
    setSelectedSymptoms((prev) => ({
      ...prev,
      [symptomId]: value,
    }));
  };

  const handleSubmit = async () => {
    // Validasi
    if (Object.keys(selectedSymptoms).length === 0) {
      alert("Mohon pilih minimal satu gejala");
      return;
    }

    if (!selectedRegion) {
      alert("Mohon pilih kecamatan");
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      // 🔥 PERBAIKAN: Kirim data dengan format yang BENAR
      const requestData = {
        symptoms: selectedSymptoms,  // Langsung object { "1": 0.5, "2": 0.4 }
        region_id: selectedRegion
      };

      console.log("📤 Sending data:", JSON.stringify(requestData, null, 2));

      const response = await fetch("http://localhost:5001/api/diagnose", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });

      console.log("📥 Response status:", response.status);

      if (!response.ok) {
        const errorData = await response.json();
        console.error("❌ Error response:", errorData);
        throw new Error(errorData.message || "Terjadi kesalahan saat memproses diagnosa");
      }

      const results = await response.json();
      console.log("✅ Results:", results);

      // Simpan hasil dengan format yang benar
      sessionStorage.setItem("diagnosisResults", JSON.stringify(results));
      sessionStorage.setItem("selectedSymptoms", JSON.stringify(selectedSymptoms));
      sessionStorage.setItem("selectedRegion", selectedRegion);

      navigate("/hasil");

    } catch (err: any) {
      console.error("❌ Error:", err);
      setError(err.message || "Gagal menghubungi server");
      alert(err.message || "Terjadi kesalahan. Silakan coba lagi.");
    } finally {
      setIsProcessing(false);
    }
  };

  const selectedCount = Object.keys(selectedSymptoms).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-transparent py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Leaf className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Diagnosa Penyakit
            </span>
          </div>

          <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Pilih Gejala yang Terlihat
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Centang gejala yang Anda lihat pada tanaman padi, lalu atur tingkat
            keyakinan untuk setiap gejala
          </p>
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl flex items-center gap-3"
          >
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span className="text-sm font-semibold">{error}</span>
          </motion.div>
        )}

        {/* Region Selection */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-6 mb-8 border border-primary/10 shadow-lg"
        >
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <label className="block text-sm font-semibold text-foreground mb-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>Pilih Kecamatan</span>
                </div>
              </label>
              <select
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value)}
                className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
                disabled={isLoading}
              >
                {regions.map((region) => (
                  <option key={region.id} value={region.id}>
                    {region.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Progress Info */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-6 mb-8 border border-primary/10 shadow-lg"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">
                Gejala Terpilih
              </p>
              <p className="font-display font-bold text-3xl text-primary">
                {selectedCount}
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <AlertCircle className="w-4 h-4" />
              <span>Pilih minimal 1 gejala</span>
            </div>
          </div>
        </motion.div>

        {/* Symptoms List */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white/80 backdrop-blur-md rounded-2xl border border-primary/10 shadow-lg">
            <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
            <p className="text-muted-foreground font-display font-medium">
              Memuat daftar gejala...
            </p>
          </div>
        ) : (
          <div className="space-y-4 mb-8">
            {symptoms.map((symptom, index) => {
              const isSelected = selectedSymptoms[symptom.id] !== undefined;
              const confidence = selectedSymptoms[symptom.id] || 0.5;
              const Icon = getSymptomIcon(symptom.category);

              return (
                <motion.div
                  key={symptom.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03, duration: 0.4 }}
                  className="group"
                >
                  <div
                    className={`bg-white rounded-2xl p-6 border-2 transition-all cursor-pointer ${
                      isSelected
                        ? "border-primary shadow-lg shadow-primary/10"
                        : "border-primary/10 hover:border-primary/30 hover:shadow-md"
                    }`}
                    onClick={() => handleSymptomToggle(symptom.id)}
                  >
                    <div className="flex items-start gap-4">
                      {/* Checkbox */}
                      <div className="mt-1">
                        <div
                          className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all ${
                            isSelected
                              ? "bg-primary border-primary"
                              : "border-primary/30 group-hover:border-primary/50"
                          }`}
                        >
                          {isSelected && (
                            <motion.svg
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-4 h-4 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </motion.svg>
                          )}
                        </div>
                      </div>

                      {/* Icon and Content */}
                      <div className="flex-1">
                        <div className="flex items-start gap-3 mb-3">
                          <div className={`p-3 rounded-xl transition-colors ${
                            isSelected ? "bg-primary/10" : "bg-muted"
                          }`}>
                            <Icon className={`w-6 h-6 ${
                              isSelected ? "text-primary" : "text-muted-foreground"
                            }`} strokeWidth={2} />
                          </div>

                          <div className="flex-1">
                            <h3 className="font-display font-semibold text-lg text-foreground mb-1">
                              {symptom.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {symptom.description}
                            </p>
                          </div>
                        </div>

                        {/* Confidence Slider */}
                        <AnimatePresence>
                          {isSelected && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                              className="pt-4 border-t border-primary/10"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <label className="block text-sm font-medium text-foreground mb-3">
                                Tingkat Keyakinan: <span className="text-primary font-semibold">
                                  {confidenceLevels.find(l => l.value === confidence)?.label}
                                </span>
                              </label>

                              <div className="space-y-3">
                                <input
                                  type="range"
                                  min="0"
                                  max="1"
                                  step="0.20"
                                  value={confidence}
                                  onChange={(e) =>
                                    handleConfidenceChange(
                                      symptom.id,
                                      parseFloat(e.target.value)
                                    )
                                  }
                                  className="w-full h-3 bg-primary/10 rounded-full appearance-none cursor-pointer
                                    [&::-webkit-slider-thumb]:appearance-none
                                    [&::-webkit-slider-thumb]:w-6
                                    [&::-webkit-slider-thumb]:h-6
                                    [&::-webkit-slider-thumb]:rounded-full
                                    [&::-webkit-slider-thumb]:bg-primary
                                    [&::-webkit-slider-thumb]:shadow-lg
                                    [&::-webkit-slider-thumb]:cursor-pointer
                                    [&::-webkit-slider-thumb]:transition-all
                                    [&::-webkit-slider-thumb]:hover:scale-110
                                    [&::-moz-range-thumb]:w-6
                                    [&::-moz-range-thumb]:h-6
                                    [&::-moz-range-thumb]:rounded-full
                                    [&::-moz-range-thumb]:bg-primary
                                    [&::-moz-range-thumb]:border-0
                                    [&::-moz-range-thumb]:shadow-lg
                                    [&::-moz-range-thumb]:cursor-pointer"
                                />

                                <div className="flex justify-between text-xs text-muted-foreground">
                                  {confidenceLevels.map((level) => (
                                    <button
                                      key={level.value}
                                      type="button"
                                      onClick={() =>
                                        handleConfidenceChange(symptom.id, level.value)
                                      }
                                      className={`px-2 py-1 rounded-lg transition-colors ${
                                        confidence === level.value
                                          ? "bg-primary/10 text-primary font-medium"
                                          : "hover:bg-muted"
                                      }`}
                                    >
                                      {level.label}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Submit Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="sticky bottom-6 z-10"
        >
          <button
            onClick={handleSubmit}
            disabled={selectedCount === 0 || isProcessing || !selectedRegion}
            className={`group w-full py-6 rounded-2xl font-display font-semibold text-lg shadow-xl transition-all flex items-center justify-center gap-3 ${
              selectedCount === 0 || isProcessing || !selectedRegion
                ? "bg-muted text-muted-foreground cursor-not-allowed"
                : "bg-primary text-white hover:bg-primary/90 hover:shadow-2xl hover:-translate-y-1"
            }`}
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                <span>Memproses Diagnosa...</span>
              </>
            ) : (
              <>
                <span>Proses Diagnosa</span>
                <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </motion.div>
      </div>
    </div>
  );
}