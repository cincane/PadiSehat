// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router";
// import { motion, AnimatePresence } from "motion/react";
// import {
//   Settings,
//   Plus,
//   Edit,
//   Trash2,
//   Save,
//   X,
//   Database,
//   Leaf,
//   Activity,
//   LogOut,
//   Loader2,
//   AlertCircle,
//   CheckCircle,
// } from "lucide-react";

// type TabType = "diseases" | "symptoms" | "rules";

// interface Disease {
//   id: string;
//   code: string;
//   name: string;
//   latinName: string;
//   description: string;
//   causes: string[];
//   treatments: string[];
//   prevention: string[];
//   severity: "low" | "medium" | "high";
// }

// interface Symptom {
//   id: string;
//   code: string;
//   name: string;
//   description: string;
//   category: string;
// }

// interface Rule {
//   id: string;
//   disease_id: string;
//   symptom_id: string;
//   cf: number;
// }







// export function AdminPage() {
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState<TabType>("diseases");
//   const [diseases, setDiseases] = useState<Disease[]>([]);
//   const [symptoms, setSymptoms] = useState<Symptom[]>([]);
//   const [rules, setRules] = useState<Rule[]>([]);

//   const [isLoading, setIsLoading] = useState(true);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [success, setSuccess] = useState<string | null>(null);

//   // Modal States
//   const [isOpenModal, setIsOpenModal] = useState(false);
//   const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
//   const [editingItem, setEditingItem] = useState<any | null>(null);
//   const [deletingItemId, setDeletingItemId] = useState<string | null>(null);

//   // Form Fields - Disease
//   const [dCode, setDCode] = useState("");
//   const [dName, setDName] = useState("");
//   const [dLatinName, setDLatinName] = useState("");
//   const [dDescription, setDDescription] = useState("");
//   const [dSeverity, setDSeverity] = useState<"low" | "medium" | "high">(
//     "medium",
//   );
//   const [dCauses, setDCauses] = useState(""); // newline separated
//   const [dTreatments, setDTreatments] = useState(""); // newline separated
//   const [dPrevention, setDPrevention] = useState(""); // newline separated

//   // Form Fields - Symptom
//   const [sCode, setSCode] = useState("");
//   const [sName, setSName] = useState("");
//   const [sDescription, setSDescription] = useState("");
//   const [sCategory, setSCategory] = useState("visual");

//   // Form Fields - Rule
//   const [rDiseaseId, setRDiseaseId] = useState("");
//   const [rSymptomId, setRSymptomId] = useState("");
//   const [rCf, setRCf] = useState("0.5");

//   const getHeaders = () => {
//     const token = localStorage.getItem("admin_token");
//     return {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${token}`,
//     };
//   };

//   const fetchData = async () => {
//     setIsLoading(true);
//     setError(null);
//     try {
//       const [dRes, sRes, rRes] = await Promise.all([
//         fetch("http://localhost:5001/api/diseases"),
//         fetch("http://localhost:5001/api/symptoms"),
//         fetch("http://localhost:5001/api/rules"),
//       ]);

//       if (dRes.ok && sRes.ok && rRes.ok) {
//         const dData = await dRes.json();
//         const sData = await sRes.json();
//         const rData = await rRes.json();

//         setDiseases(dData);
//         setSymptoms(sData);
//         setRules(rData);
//       } else {
//         setError("Gagal memuat data dari server");
//       }
//     } catch (err) {
//       setError("Gagal menghubungi server");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const handleLogout = async () => {
//     try {
//       await fetch("http://localhost:5001/api/auth/logout", {
//         method: "POST",
//       });
//     } catch (err) {
//       console.error("Gagal memanggil logout server:", err);
//     }

//     localStorage.removeItem("admin_token");
//     navigate("/admin/login");
//   };

//   const openAddModal = () => {
//     setEditingItem(null);
//     setError(null);
//     // Reset Form Fields
//     setDCode("");
//     setDName("");
//     setDLatinName("");
//     setDDescription("");
//     setDSeverity("medium");
//     setDCauses("");
//     setDTreatments("");
//     setDPrevention("");

//     setSCode("");
//     setSName("");
//     setSDescription("");
//     setSCategory("visual");

//     setRDiseaseId(diseases[0]?.id || "");
//     setRSymptomId(symptoms[0]?.id || "");
//     setRCf("0.5");

//     setIsOpenModal(true);
//   };

//   const openEditModal = (item: any) => {
//     setEditingItem(item);
//     setError(null);

//     if (activeTab === "diseases") {
//       setDCode(item.code || "");
//       setDName(item.name || "");
//       setDLatinName(item.latinName || "");
//       setDDescription(item.description || "");
//       setDSeverity(item.severity || "medium");
//       setDCauses(Array.isArray(item.causes) ? item.causes.join("\n") : "");
//       setDTreatments(
//         Array.isArray(item.treatments) ? item.treatments.join("\n") : "",
//       );
//       setDPrevention(
//         Array.isArray(item.prevention) ? item.prevention.join("\n") : "",
//       );
//     } else if (activeTab === "symptoms") {
//       setSCode(item.code || "");
//       setSName(item.name || "");
//       setSDescription(item.description || "");
//       setSCategory(item.category || "visual");
//     } else if (activeTab === "rules") {
//       setRDiseaseId(item.disease_id || "");
//       setRSymptomId(item.symptom_id || "");
//       setRCf(item.cf.toString() || "0.5");
//     }

//     setIsOpenModal(true);
//   };

//   const handleDelete = async (id: string) => {
//     setError(null);
//     setSuccess(null);

//     try {
//       const response = await fetch(
//         `http://localhost:5001/api/${activeTab}/${id}`,
//         {
//           method: "DELETE",
//           headers: getHeaders(),
//         },
//       );

//       const data = await response.json();

//       if (response.ok) {
//         setSuccess("Data berhasil dihapus");

//         // TUTUP MODAL DELETE
//         setDeletingItemId(null);

//         // REFRESH DATA
//         fetchData();

//         // HILANGKAN ALERT SUCCESS OTOMATIS
//         setTimeout(() => setSuccess(null), 3000);
//       } else {
//         setError(data.message || "Gagal menghapus data");

//         // kalau gagal, modal juga ditutup biar tidak stuck
//         setDeletingItemId(null);
//       }
//     } catch (err) {
//       setError("Gagal menghubungi server");

//       // tutup modal kalau error network
//       setDeletingItemId(null);
//     }
//   };

//   const handleFormSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setError(null);
//     setIsSubmitting(true);

//     let body = {};
//     let url = `http://localhost:5001/api/${activeTab}`;
//     let method = editingItem ? "PUT" : "POST";

//     if (editingItem) {
//       url += `/${editingItem.id}`;
//     }

//     if (activeTab === "diseases") {
//       const causesArr = dCauses
//         .split("\n")
//         .map((c) => c.trim())
//         .filter((c) => c.length > 0);
//       const treatmentsArr = dTreatments
//         .split("\n")
//         .map((t) => t.trim())
//         .filter((t) => t.length > 0);
//       const preventionArr = dPrevention
//         .split("\n")
//         .map((p) => p.trim())
//         .filter((p) => p.length > 0);

//       body = {
//         code: dCode,
//         name: dName,
//         latin_name: dLatinName,
//         description: dDescription,
//         severity: dSeverity,
//         causes: causesArr,
//         treatments: treatmentsArr,
//         prevention: preventionArr,
//       };
//     } else if (activeTab === "symptoms") {
//       body = {
//         code: sCode,
//         name: sName,
//         description: sDescription,
//         category: sCategory,
//       };
//     } else if (activeTab === "rules") {
//       body = {
//         disease_id: rDiseaseId,
//         symptom_id: rSymptomId,
//         cf: parseFloat(rCf),
//       };
//     }

//     try {
//       const response = await fetch(url, {
//         method,
//         headers: getHeaders(),
//         body: JSON.stringify(body),
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setSuccess(
//           editingItem
//             ? "Data berhasil diperbarui"
//             : "Data berhasil ditambahkan",
//         );
//         setIsOpenModal(false);
//         fetchData();
//         // Clear success message after 3 seconds
//         setTimeout(() => setSuccess(null), 3000);
//       } else {
//         setError(data.message || "Gagal memproses data");
//       }
//     } catch (err) {
//       setError("Gagal menghubungi server");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const tabs = [
//     {
//       id: "diseases" as TabType,
//       label: "Penyakit",
//       icon: Leaf,
//       count: diseases.length,
//     },
//     {
//       id: "symptoms" as TabType,
//       label: "Gejala",
//       icon: Activity,
//       count: symptoms.length,
//     },
//     {
//       id: "rules" as TabType,
//       label: "Aturan CF",
//       icon: Database,
//       count: rules.length,
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-primary/5 to-transparent py-12">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Success Alert */}
//         {success && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             className="mb-6 p-4 bg-primary/10 border border-primary/20 text-primary rounded-2xl flex items-center gap-3 shadow-md"
//           >
//             <CheckCircle className="w-5 h-5 shrink-0" />
//             <span className="text-sm font-semibold">{success}</span>
//           </motion.div>
//         )}

//         {/* Error Alert */}
//         {error && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="mb-6 p-4 bg-chart-5/10 border border-chart-5/20 text-chart-5 rounded-2xl flex items-center gap-3 shadow-md"
//           >
//             <AlertCircle className="w-5 h-5 shrink-0" />
//             <span className="text-sm font-semibold">{error}</span>
//           </motion.div>
//         )}

//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="mb-12"
//         >
//           <div className="flex flex-wrap items-center justify-between gap-4">
//             <div className="flex items-center gap-3">
//               <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
//                 <Settings className="w-4 h-4 text-primary" />
//                 <span className="text-sm font-medium text-primary">
//                   Panel Admin
//                 </span>
//               </div>
//             </div>

//             <button
//               onClick={() => setIsLogoutModalOpen(true)}
//               className="px-5 py-2.5 bg-neutral-100 hover:bg-chart-5/10 text-neutral-700 hover:text-chart-5 rounded-xl font-medium transition-all flex items-center gap-2 border border-neutral-200 hover:border-chart-5/20 cursor-pointer shadow-sm"
//             >
//               <LogOut className="w-4 h-4" />
//               <span>Keluar</span>
//             </button>
//           </div>

//           <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mt-6">
//             <div>
//               <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-3">
//                 Dashboard Admin
//               </h1>
//               <p className="text-lg text-muted-foreground">
//                 Kelola data penyakit, gejala, dan aturan Certainty Factor padi
//               </p>
//             </div>

//             <button
//               onClick={openAddModal}
//               className="group px-6 py-4 bg-primary text-white rounded-2xl font-display font-semibold shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all flex items-center gap-3 cursor-pointer"
//             >
//               <Plus className="w-5 h-5" />
//               <span>Tambah Data</span>
//             </button>
//           </div>
//         </motion.div>

//         {/* Stats Cards */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="grid md:grid-cols-3 gap-6 mb-8"
//         >
//           {tabs.map((tab, index) => {
//             const Icon = tab.icon;
//             return (
//               <motion.div
//                 key={tab.id}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ delay: 0.2 + index * 0.05 }}
//                 className="bg-white rounded-2xl p-6 border border-primary/10 shadow-lg"
//               >
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm text-muted-foreground mb-1">
//                       Total {tab.label}
//                     </p>
//                     <p className="font-display font-bold text-4xl text-primary">
//                       {tab.count}
//                     </p>
//                   </div>
//                   <div className="p-4 bg-primary/10 rounded-2xl">
//                     <Icon className="w-8 h-8 text-primary" strokeWidth={2} />
//                   </div>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </motion.div>

//         {/* Tabs */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3 }}
//           className="bg-white rounded-2xl border border-primary/10 shadow-lg overflow-hidden"
//         >
//           {/* Tab Headers */}
//           <div className="flex border-b border-primary/10">
//             {tabs.map((tab) => {
//               const Icon = tab.icon;
//               const isActive = activeTab === tab.id;

//               return (
//                 <button
//                   key={tab.id}
//                   onClick={() => {
//                     setActiveTab(tab.id);
//                     setError(null);
//                   }}
//                   className={`flex-1 relative px-6 py-5 font-display font-semibold text-lg transition-colors flex items-center justify-center gap-3 cursor-pointer ${
//                     isActive
//                       ? "text-primary bg-primary/5"
//                       : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
//                   }`}
//                 >
//                   {isActive && (
//                     <motion.div
//                       layoutId="activeTab"
//                       className="absolute bottom-0 left-0 right-0 h-1 bg-primary"
//                       transition={{
//                         type: "spring",
//                         bounce: 0.2,
//                         duration: 0.6,
//                       }}
//                     />
//                   )}
//                   <Icon className="w-5 h-5" strokeWidth={2} />
//                   <span>{tab.label}</span>
//                   <span
//                     className={`px-2.5 py-0.5 rounded-full text-sm ${
//                       isActive
//                         ? "bg-primary/20 text-primary"
//                         : "bg-muted text-muted-foreground"
//                     }`}
//                   >
//                     {tab.count}
//                   </span>
//                 </button>
//               );
//             })}
//           </div>

//           {/* Tab Content */}
//           <div className="p-8">
//             {isLoading ? (
//               <div className="flex flex-col items-center justify-center py-20">
//                 <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
//                 <p className="text-muted-foreground font-display font-medium">
//                   Memuat data...
//                 </p>
//               </div>
//             ) : (
//               <>
//                 {/* Diseases Table */}
//                 {activeTab === "diseases" && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.3 }}
//                   >
//                     <div className="overflow-x-auto">
//                       <table className="w-full">
//                         <thead>
//                           <tr className="border-b border-primary/10">
//                             <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
//                               Kode
//                             </th>
//                             <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
//                               Nama Penyakit
//                             </th>
//                             <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
//                               Nama Latin
//                             </th>
//                             <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
//                               Keparahan
//                             </th>
//                             <th className="text-right py-4 px-4 font-display font-semibold text-foreground">
//                               Aksi
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {diseases.map((disease) => (
//                             <tr
//                               key={disease.id}
//                               className="border-b border-primary/5 hover:bg-primary/5 transition-colors"
//                             >
//                               <td className="py-4 px-4">
//                                 <span className="inline-flex px-3 py-1 bg-primary/10 text-primary rounded-lg font-medium">
//                                   {disease.code}
//                                 </span>
//                               </td>
//                               <td className="py-4 px-4 text-foreground font-medium">
//                                 {disease.name}
//                               </td>
//                               <td className="py-4 px-4 text-muted-foreground italic">
//                                 {disease.latinName}
//                               </td>
//                               <td className="py-4 px-4">
//                                 <span
//                                   className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${
//                                     disease.severity === "high"
//                                       ? "bg-chart-5/10 text-chart-5"
//                                       : disease.severity === "medium"
//                                         ? "bg-chart-4/10 text-chart-4"
//                                         : "bg-primary/10 text-primary"
//                                   }`}
//                                 >
//                                   {disease.severity}
//                                 </span>
//                               </td>
//                               <td className="py-4 px-4">
//                                 <div className="flex items-center justify-end gap-2">
//                                   <button
//                                     onClick={() => openEditModal(disease)}
//                                     className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors cursor-pointer"
//                                   >
//                                     <Edit className="w-5 h-5" />
//                                   </button>
//                                   <button
//                                     onClick={() => {
//                                       setDeletingItemId(disease.id);
//                                     }}
//                                     className="p-2 hover:bg-chart-5/10 text-chart-5 rounded-lg transition-colors cursor-pointer"
//                                   >
//                                     <Trash2 className="w-5 h-5" />
//                                   </button>
//                                 </div>
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   </motion.div>
//                 )}

//                 {/* Symptoms Table */}
//                 {activeTab === "symptoms" && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.3 }}
//                   >
//                     <div className="overflow-x-auto">
//                       <table className="w-full">
//                         <thead>
//                           <tr className="border-b border-primary/10">
//                             <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
//                               Kode
//                             </th>
//                             <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
//                               Nama Gejala
//                             </th>
//                             <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
//                               Kategori
//                             </th>
//                             <th className="text-right py-4 px-4 font-display font-semibold text-foreground">
//                               Aksi
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {symptoms.map((symptom) => (
//                             <tr
//                               key={symptom.id}
//                               className="border-b border-primary/5 hover:bg-primary/5 transition-colors"
//                             >
//                               <td className="py-4 px-4">
//                                 <span className="inline-flex px-3 py-1 bg-primary/10 text-primary rounded-lg font-medium">
//                                   {symptom.code}
//                                 </span>
//                               </td>
//                               <td className="py-4 px-4 text-foreground font-medium">
//                                 {symptom.name}
//                               </td>
//                               <td className="py-4 px-4">
//                                 <span className="px-2.5 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs font-medium capitalize">
//                                   {symptom.category}
//                                 </span>
//                               </td>
//                               <td className="py-4 px-4">
//                                 <div className="flex items-center justify-end gap-2">
//                                   <button
//                                     onClick={() => openEditModal(symptom)}
//                                     className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors cursor-pointer"
//                                   >
//                                     <Edit className="w-5 h-5" />
//                                   </button>
//                                   <button
//                                     onClick={() => handleDelete(symptom.id)}
//                                     className="p-2 hover:bg-chart-5/10 text-chart-5 rounded-lg transition-colors cursor-pointer"
//                                   >
//                                     <Trash2 className="w-5 h-5" />
//                                   </button>
//                                 </div>
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   </motion.div>
//                 )}

//                 {/* Rules Table */}
//                 {activeTab === "rules" && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.3 }}
//                   >
//                     <div className="overflow-x-auto">
//                       <table className="w-full">
//                         <thead>
//                           <tr className="border-b border-primary/10">
//                             <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
//                               Penyakit
//                             </th>
//                             <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
//                               Gejala
//                             </th>
//                             <th className="text-center py-4 px-4 font-display font-semibold text-foreground">
//                               Nilai CF
//                             </th>
//                             <th className="text-right py-4 px-4 font-display font-semibold text-foreground">
//                               Aksi
//                             </th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {rules.map((rule) => {
//                             const disease = diseases.find(
//                               (d) =>
//                                 d.id.toString() === rule.disease_id.toString(),
//                             );
//                             const symptom = symptoms.find(
//                               (s) =>
//                                 s.id.toString() === rule.symptom_id.toString(),
//                             );

//                             return (
//                               <tr
//                                 key={rule.id}
//                                 className="border-b border-primary/5 hover:bg-primary/5 transition-colors"
//                               >
//                                 <td className="py-4 px-4">
//                                   <span className="inline-flex px-3 py-1 bg-primary/10 text-primary rounded-lg font-medium text-sm">
//                                     {disease
//                                       ? `${disease.code} - ${disease.name}`
//                                       : "Penyakit Terhapus"}
//                                   </span>
//                                 </td>
//                                 <td className="py-4 px-4 text-foreground font-medium">
//                                   {symptom
//                                     ? `${symptom.code} - ${symptom.name}`
//                                     : "Gejala Terhapus"}
//                                 </td>
//                                 <td className="py-4 px-4">
//                                   <div className="flex items-center justify-center">
//                                     <span className="px-4 py-2 bg-chart-4/10 text-chart-4 rounded-lg font-display font-semibold">
//                                       {rule.cf.toFixed(2)}
//                                     </span>
//                                   </div>
//                                 </td>
//                                 <td className="py-4 px-4">
//                                   <div className="flex items-center justify-end gap-2">
//                                     <button
//                                       onClick={() => openEditModal(rule)}
//                                       className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors cursor-pointer"
//                                     >
//                                       <Edit className="w-5 h-5" />
//                                     </button>
//                                     <button
//                                       onClick={() => handleDelete(rule.id)}
//                                       className="p-2 hover:bg-chart-5/10 text-chart-5 rounded-lg transition-colors cursor-pointer"
//                                     >
//                                       <Trash2 className="w-5 h-5" />
//                                     </button>
//                                   </div>
//                                 </td>
//                               </tr>
//                             );
//                           })}
//                         </tbody>
//                       </table>
//                     </div>
//                   </motion.div>
//                 )}
//               </>
//             )}
//           </div>
//         </motion.div>

//         {/* Modal Form */}
//         <AnimatePresence>
//           {isOpenModal && (
//             <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
//               <motion.div
//                 initial={{ opacity: 0, scale: 0.95, y: 20 }}
//                 animate={{ opacity: 1, scale: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.95, y: 20 }}
//                 className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl my-8 relative"
//               >
//                 <div className="flex items-center justify-between mb-6 border-b border-primary/10 pb-4">
//                   <h3 className="font-display font-bold text-2xl text-foreground">
//                     {editingItem ? "Ubah" : "Tambah"}{" "}
//                     {tabs.find((t) => t.id === activeTab)?.label}
//                   </h3>
//                   <button
//                     onClick={() => setIsOpenModal(false)}
//                     className="p-2 hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
//                   >
//                     <X className="w-6 h-6 text-muted-foreground" />
//                   </button>
//                 </div>

//                 <form
//                   onSubmit={handleFormSubmit}
//                   className="space-y-5 max-h-[70vh] overflow-y-auto pr-2"
//                 >
//                   {/* DISEASE FORM FIELDS */}
//                   {activeTab === "diseases" && (
//                     <div className="space-y-4">
//                       <div className="grid grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-sm font-semibold text-foreground mb-2">
//                             Kode
//                           </label>
//                           <input
//                             type="text"
//                             required
//                             placeholder="P001"
//                             value={dCode}
//                             onChange={(e) => setDCode(e.target.value)}
//                             className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
//                           />
//                         </div>
//                         <div>
//                           <label className="block text-sm font-semibold text-foreground mb-2">
//                             Nama Penyakit
//                           </label>
//                           <input
//                             type="text"
//                             required
//                             placeholder="Masukkan nama penyakit"
//                             value={dName}
//                             onChange={(e) => setDName(e.target.value)}
//                             className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
//                           />
//                         </div>
//                       </div>

//                       <div className="grid grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-sm font-semibold text-foreground mb-2">
//                             Nama Latin
//                           </label>
//                           <input
//                             type="text"
//                             placeholder="Pyricularia oryzae"
//                             value={dLatinName}
//                             onChange={(e) => setDLatinName(e.target.value)}
//                             className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
//                           />
//                         </div>
//                         <div>
//                           <label className="block text-sm font-semibold text-foreground mb-2">
//                             Tingkat Keparahan
//                           </label>
//                           <select
//                             value={dSeverity}
//                             onChange={(e) =>
//                               setDSeverity(e.target.value as any)
//                             }
//                             className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
//                           >
//                             <option value="low">Rendah (Low)</option>
//                             <option value="medium">Sedang (Medium)</option>
//                             <option value="high">Tinggi (High)</option>
//                           </select>
//                         </div>
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-foreground mb-2">
//                           Deskripsi
//                         </label>
//                         <textarea
//                           placeholder="Masukkan penjelasan penyakit..."
//                           rows={3}
//                           value={dDescription}
//                           onChange={(e) => setDDescription(e.target.value)}
//                           className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm resize-none"
//                         ></textarea>
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-foreground mb-2">
//                           Penyebab (Satu per baris)
//                         </label>
//                         <textarea
//                           placeholder="Kelembaban tinggi&#10;Curah hujan tinggi"
//                           rows={3}
//                           value={dCauses}
//                           onChange={(e) => setDCauses(e.target.value)}
//                           className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm resize-none font-mono"
//                         ></textarea>
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-foreground mb-2">
//                           Rekomendasi Penanganan (Satu per baris)
//                         </label>
//                         <textarea
//                           placeholder="Aplikasi fungisida berbahan aktif Tricyclazole&#10;Semprot dengan fungisida Isoprothiolane"
//                           rows={3}
//                           value={dTreatments}
//                           onChange={(e) => setDTreatments(e.target.value)}
//                           className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm resize-none font-mono"
//                         ></textarea>
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-foreground mb-2">
//                           Rekomendasi Pencegahan (Satu per baris)
//                         </label>
//                         <textarea
//                           placeholder="Gunakan varietas tahan penyakit&#10;Atur jarak tanam yang baik"
//                           rows={3}
//                           value={dPrevention}
//                           onChange={(e) => setDPrevention(e.target.value)}
//                           className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm resize-none font-mono"
//                         ></textarea>
//                       </div>
//                     </div>
//                   )}

//                   {/* SYMPTOM FORM FIELDS */}
//                   {activeTab === "symptoms" && (
//                     <div className="space-y-4">
//                       <div className="grid grid-cols-2 gap-4">
//                         <div>
//                           <label className="block text-sm font-semibold text-foreground mb-2">
//                             Kode
//                           </label>
//                           <input
//                             type="text"
//                             required
//                             placeholder="G001"
//                             value={sCode}
//                             onChange={(e) => setSCode(e.target.value)}
//                             className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
//                           />
//                         </div>
//                         <div>
//                           <label className="block text-sm font-semibold text-foreground mb-2">
//                             Kategori
//                           </label>
//                           <select
//                             value={sCategory}
//                             onChange={(e) => setSCategory(e.target.value)}
//                             className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
//                           >
//                             <option value="visual">
//                               Visual (Daun, Bercak, warna)
//                             </option>
//                             <option value="kondisi">
//                               Kondisi (Daun mengering, patah)
//                             </option>
//                             <option value="hama">
//                               Hama (Wereng, serangga)
//                             </option>
//                           </select>
//                         </div>
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-foreground mb-2">
//                           Nama Gejala
//                         </label>
//                         <input
//                           type="text"
//                           required
//                           placeholder="Masukkan detail gejala"
//                           value={sName}
//                           onChange={(e) => setSName(e.target.value)}
//                           className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
//                         />
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-foreground mb-2">
//                           Keterangan Gejala
//                         </label>
//                         <textarea
//                           placeholder="Bercak berbentuk bulat berwarna coklat..."
//                           rows={4}
//                           value={sDescription}
//                           onChange={(e) => setSDescription(e.target.value)}
//                           className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm resize-none"
//                         ></textarea>
//                       </div>
//                     </div>
//                   )}

//                   {/* RULE FORM FIELDS */}
//                   {activeTab === "rules" && (
//                     <div className="space-y-4">
//                       <div>
//                         <label className="block text-sm font-semibold text-foreground mb-2">
//                           Penyakit
//                         </label>
//                         <select
//                           required
//                           value={rDiseaseId}
//                           onChange={(e) => setRDiseaseId(e.target.value)}
//                           className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
//                         >
//                           {diseases.map((d) => (
//                             <option key={d.id} value={d.id}>
//                               {d.code} - {d.name}
//                             </option>
//                           ))}
//                         </select>
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-foreground mb-2">
//                           Gejala
//                         </label>
//                         <select
//                           required
//                           value={rSymptomId}
//                           onChange={(e) => setRSymptomId(e.target.value)}
//                           className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
//                         >
//                           {symptoms.map((s) => (
//                             <option key={s.id} value={s.id}>
//                               {s.code} - {s.name}
//                             </option>
//                           ))}
//                         </select>
//                       </div>

//                       <div>
//                         <label className="block text-sm font-semibold text-foreground mb-2">
//                           Certainty Factor (CF) Pakar (0.0 - 1.0)
//                         </label>
//                         <input
//                           type="number"
//                           required
//                           min="0.0"
//                           max="1.0"
//                           step="0.05"
//                           value={rCf}
//                           onChange={(e) => setRCf(e.target.value)}
//                           className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
//                         />
//                       </div>
//                     </div>
//                   )}

//                   <div className="flex gap-4 border-t border-primary/10 pt-6 mt-6">
//                     <button
//                       type="button"
//                       onClick={() => setIsOpenModal(false)}
//                       className="flex-1 px-6 py-3.5 bg-neutral-100 text-neutral-700 rounded-xl font-medium hover:bg-neutral-200 transition-colors cursor-pointer"
//                     >
//                       Batal
//                     </button>
//                     <button
//                       type="submit"
//                       disabled={isSubmitting}
//                       className="flex-1 px-6 py-3.5 bg-primary text-white rounded-xl font-display font-semibold hover:bg-primary/95 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
//                     >
//                       {isSubmitting ? (
//                         <>
//                           <Loader2 className="w-5 h-5 animate-spin" />
//                           <span>Menyimpan...</span>
//                         </>
//                       ) : (
//                         <>
//                           <Save className="w-5 h-5" />
//                           <span>Simpan</span>
//                         </>
//                       )}
//                     </button>
//                   </div>
//                 </form>
//               </motion.div>
//             </div>
//           )}
//           {isLogoutModalOpen && (
//             <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
//               <motion.div
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 0.9 }}
//                 className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl"
//               >
//                 <div className="text-center">
//                   <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-chart-5/10 flex items-center justify-center">
//                     <LogOut className="w-8 h-8 text-chart-5" />
//                   </div>

//                   <h3 className="text-2xl font-bold mb-2">Konfirmasi Logout</h3>

//                   <p className="text-muted-foreground mb-6">
//                     Apakah Anda yakin ingin keluar dari panel admin?
//                   </p>

//                   <div className="flex gap-4">
//                     <button
//                       onClick={() => setIsLogoutModalOpen(false)}
//                       className="flex-1 px-4 py-3 bg-neutral-100 rounded-xl hover:bg-neutral-200 transition"
//                     >
//                       Batal
//                     </button>

//                     <button
//                       onClick={handleLogout}
//                       className="flex-1 px-4 py-3 bg-chart-5 text-white rounded-xl hover:opacity-90 transition"
//                     >
//                       Ya, Keluar
//                     </button>
//                   </div>
//                 </div>
//               </motion.div>
//             </div>
//           )}

//           {/* DELETE CONFIRMATION MODAL */}
//           {deletingItemId && (
//             <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center">
//               <motion.div
//                 initial={{ opacity: 0, scale: 0.95 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 exit={{ opacity: 0, scale: 0.95 }}
//                 className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl"
//               >
//                 <div className="text-center">
//                   <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
//                     <Trash2 className="w-8 h-8 text-red-600" />
//                   </div>

//                   <h3 className="text-xl font-semibold mb-2">Hapus Data</h3>

//                   <p className="text-gray-600 mb-6">
//                     Apakah Anda yakin ingin menghapus data ini?
//                   </p>

//                   <div className="flex gap-3">
//                     <button
//                       onClick={() => setDeletingItemId(null)}
//                       className="flex-1 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
//                     >
//                       Batal
//                     </button>

//                     <button
//                       onClick={() => handleDelete(deletingItemId)}
//                       className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
//                     >
//                       Ya, Hapus
//                     </button>
//                   </div>
//                 </div>
//               </motion.div>
//             </div>
//           )}
//         </AnimatePresence>
//       </div>
//     </div>
//   );
// }





import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Settings,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Database,
  Leaf,
  Activity,
  LogOut,
  Loader2,
  AlertCircle,
  CheckCircle,
  MapPin, // Tambahkan ini
} from "lucide-react";

type TabType = "diseases" | "symptoms" | "rules" | "regions";

interface Disease {
  id: string;
  code: string;
  name: string;
  latinName: string;
  description: string;
  causes: string[];
  treatments: string[];
  prevention: string[];
  severity: "low" | "medium" | "high";
}

interface Symptom {
  id: string;
  code: string;
  name: string;
  description: string;
  category: string;
}

interface Rule {
  id: string;
  disease_id: string;
  symptom_id: string;
  cf: number;
}

interface Region {
  id: string;
  name: string;
}

export function AdminPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>("diseases");
  const [diseases, setDiseases] = useState<Disease[]>([]);
  const [symptoms, setSymptoms] = useState<Symptom[]>([]);
  const [rules, setRules] = useState<Rule[]>([]);
  const [regions, setRegions] = useState<Region[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Modal States
  const [isOpenModal, setIsOpenModal] = useState(false);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [deletingItemId, setDeletingItemId] = useState<string | null>(null);

  // Form Fields - Disease
  const [dCode, setDCode] = useState("");
  const [dName, setDName] = useState("");
  const [dLatinName, setDLatinName] = useState("");
  const [dDescription, setDDescription] = useState("");
  const [dSeverity, setDSeverity] = useState<"low" | "medium" | "high">(
    "medium",
  );
  const [dCauses, setDCauses] = useState("");
  const [dTreatments, setDTreatments] = useState("");
  const [dPrevention, setDPrevention] = useState("");

  // Form Fields - Symptom
  const [sCode, setSCode] = useState("");
  const [sName, setSName] = useState("");
  const [sDescription, setSDescription] = useState("");
  const [sCategory, setSCategory] = useState("visual");

  // Form Fields - Rule
  const [rDiseaseId, setRDiseaseId] = useState("");
  const [rSymptomId, setRSymptomId] = useState("");
  const [rCf, setRCf] = useState("0.5");

  // Form Fields - Region
  const [rName, setRName] = useState("");

  const getHeaders = () => {
    const token = localStorage.getItem("admin_token");
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [dRes, sRes, rRes] = await Promise.all([
        fetch("http://localhost:5001/api/diseases"),
        fetch("http://localhost:5001/api/symptoms"),
        fetch("http://localhost:5001/api/rules"),
      ]);

      if (dRes.ok && sRes.ok && rRes.ok) {
        const dData = await dRes.json();
        const sData = await sRes.json();
        const rData = await rRes.json();

        setDiseases(dData);
        setSymptoms(sData);
        setRules(rData);
      } else {
        setError("Gagal memuat data dari server");
      }
    } catch (err) {
      setError("Gagal menghubungi server");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchRegions = async () => {
    try {
      const response = await fetch("http://localhost:5001/api/regions", {
        headers: getHeaders(),
      });
      if (response.ok) {
        const data = await response.json();
        setRegions(data);
      }
    } catch (err) {
      console.error("Gagal memuat kecamatan:", err);
    }
  };

  useEffect(() => {
    fetchData();
    fetchRegions();
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5001/api/auth/logout", {
        method: "POST",
      });
    } catch (err) {
      console.error("Gagal memanggil logout server:", err);
    }

    localStorage.removeItem("admin_token");
    navigate("/admin/login");
  };

  const openAddModal = () => {
    setEditingItem(null);
    setError(null);
    // Reset Form Fields
    setDCode("");
    setDName("");
    setDLatinName("");
    setDDescription("");
    setDSeverity("medium");
    setDCauses("");
    setDTreatments("");
    setDPrevention("");

    setSCode("");
    setSName("");
    setSDescription("");
    setSCategory("visual");

    setRDiseaseId(diseases[0]?.id || "");
    setRSymptomId(symptoms[0]?.id || "");
    setRCf("0.5");

    setRName("");

    setIsOpenModal(true);
  };

  const openEditModal = (item: any) => {
    setEditingItem(item);
    setError(null);

    if (activeTab === "diseases") {
      setDCode(item.code || "");
      setDName(item.name || "");
      setDLatinName(item.latinName || "");
      setDDescription(item.description || "");
      setDSeverity(item.severity || "medium");
      setDCauses(Array.isArray(item.causes) ? item.causes.join("\n") : "");
      setDTreatments(
        Array.isArray(item.treatments) ? item.treatments.join("\n") : "",
      );
      setDPrevention(
        Array.isArray(item.prevention) ? item.prevention.join("\n") : "",
      );
    } else if (activeTab === "symptoms") {
      setSCode(item.code || "");
      setSName(item.name || "");
      setSDescription(item.description || "");
      setSCategory(item.category || "visual");
    } else if (activeTab === "rules") {
      setRDiseaseId(item.disease_id || "");
      setRSymptomId(item.symptom_id || "");
      setRCf(item.cf.toString() || "0.5");
    } else if (activeTab === "regions") {
      setRName(item.name || "");
    }

    setIsOpenModal(true);
  };

  const handleDelete = async (id: string) => {
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch(
        `http://localhost:5001/api/${activeTab}/${id}`,
        {
          method: "DELETE",
          headers: getHeaders(),
        },
      );

      const data = await response.json();

      if (response.ok) {
        setSuccess("Data berhasil dihapus");
        setDeletingItemId(null);
        fetchData();
        if (activeTab === "regions") {
          fetchRegions();
        }
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError(data.message || "Gagal menghapus data");
        setDeletingItemId(null);
      }
    } catch (err) {
      setError("Gagal menghubungi server");
      setDeletingItemId(null);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    let body = {};
    let url = `http://localhost:5001/api/${activeTab}`;
    let method = editingItem ? "PUT" : "POST";

    if (editingItem) {
      url += `/${editingItem.id}`;
    }

    if (activeTab === "diseases") {
      const causesArr = dCauses
        .split("\n")
        .map((c) => c.trim())
        .filter((c) => c.length > 0);
      const treatmentsArr = dTreatments
        .split("\n")
        .map((t) => t.trim())
        .filter((t) => t.length > 0);
      const preventionArr = dPrevention
        .split("\n")
        .map((p) => p.trim())
        .filter((p) => p.length > 0);

      body = {
        code: dCode,
        name: dName,
        latin_name: dLatinName,
        description: dDescription,
        severity: dSeverity,
        causes: causesArr,
        treatments: treatmentsArr,
        prevention: preventionArr,
      };
    } else if (activeTab === "symptoms") {
      body = {
        code: sCode,
        name: sName,
        description: sDescription,
        category: sCategory,
      };
    } else if (activeTab === "rules") {
      body = {
        disease_id: rDiseaseId,
        symptom_id: rSymptomId,
        cf: parseFloat(rCf),
      };
    } else if (activeTab === "regions") {
      body = {
        name: rName,
      };
    }

    try {
      const response = await fetch(url, {
        method,
        headers: getHeaders(),
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess(
          editingItem
            ? "Data berhasil diperbarui"
            : "Data berhasil ditambahkan",
        );
        setIsOpenModal(false);
        fetchData();
        if (activeTab === "regions") {
          fetchRegions();
        }
        setTimeout(() => setSuccess(null), 3000);
      } else {
        setError(data.message || "Gagal memproses data");
      }
    } catch (err) {
      setError("Gagal menghubungi server");
    } finally {
      setIsSubmitting(false);
    }
  };

  const tabs = [
    {
      id: "diseases" as TabType,
      label: "Penyakit",
      icon: Leaf,
      count: diseases.length,
    },
    {
      id: "symptoms" as TabType,
      label: "Gejala",
      icon: Activity,
      count: symptoms.length,
    },
    {
      id: "rules" as TabType,
      label: "Aturan CF",
      icon: Database,
      count: rules.length,
    },
    {
      id: "regions" as TabType,
      label: "Kecamatan",
      icon: MapPin,
      count: regions.length,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-transparent py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Alert */}
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mb-6 p-4 bg-primary/10 border border-primary/20 text-primary rounded-2xl flex items-center gap-3 shadow-md"
          >
            <CheckCircle className="w-5 h-5 shrink-0" />
            <span className="text-sm font-semibold">{success}</span>
          </motion.div>
        )}

        {/* Error Alert */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-chart-5/10 border border-chart-5/20 text-chart-5 rounded-2xl flex items-center gap-3 shadow-md"
          >
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span className="text-sm font-semibold">{error}</span>
          </motion.div>
        )}

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
                <Settings className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">
                  Panel Admin
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsLogoutModalOpen(true)}
              className="px-5 py-2.5 bg-neutral-100 hover:bg-chart-5/10 text-neutral-700 hover:text-chart-5 rounded-xl font-medium transition-all flex items-center gap-2 border border-neutral-200 hover:border-chart-5/20 cursor-pointer shadow-sm"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar</span>
            </button>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mt-6">
            <div>
              <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-3">
                Dashboard Admin
              </h1>
              <p className="text-lg text-muted-foreground">
                Kelola data penyakit, gejala, aturan Certainty Factor, dan kecamatan padi
              </p>
            </div>

            <button
              onClick={openAddModal}
              className="group px-6 py-4 bg-primary text-white rounded-2xl font-display font-semibold shadow-lg hover:shadow-xl hover:bg-primary/90 transition-all flex items-center gap-3 cursor-pointer"
            >
              <Plus className="w-5 h-5" />
              <span>Tambah Data</span>
            </button>
          </div>
        </motion.div>

        {/* Stats Cards - Ubah grid jadi 4 kolom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-4 gap-6 mb-8"
        >
          {tabs.map((tab, index) => {
            const Icon = tab.icon;
            return (
              <motion.div
                key={tab.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                className="bg-white rounded-2xl p-6 border border-primary/10 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Total {tab.label}
                    </p>
                    <p className="font-display font-bold text-4xl text-primary">
                      {tab.count}
                    </p>
                  </div>
                  <div className="p-4 bg-primary/10 rounded-2xl">
                    <Icon className="w-8 h-8 text-primary" strokeWidth={2} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-primary/10 shadow-lg overflow-hidden"
        >
          {/* Tab Headers */}
          <div className="flex border-b border-primary/10 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setError(null);
                  }}
                  className={`flex-1 relative px-6 py-5 font-display font-semibold text-lg transition-colors flex items-center justify-center gap-3 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "text-primary bg-primary/5"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-1 bg-primary"
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.6,
                      }}
                    />
                  )}
                  <Icon className="w-5 h-5" strokeWidth={2} />
                  <span>{tab.label}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-sm ${
                      isActive
                        ? "bg-primary/20 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
                <p className="text-muted-foreground font-display font-medium">
                  Memuat data...
                </p>
              </div>
            ) : (
              <>
                {/* Diseases Table */}
                {activeTab === "diseases" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-primary/10">
                            <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
                              Kode
                            </th>
                            <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
                              Nama Penyakit
                            </th>
                            <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
                              Nama Latin
                            </th>
                            <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
                              Keparahan
                            </th>
                            <th className="text-right py-4 px-4 font-display font-semibold text-foreground">
                              Aksi
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {diseases.map((disease) => (
                            <tr
                              key={disease.id}
                              className="border-b border-primary/5 hover:bg-primary/5 transition-colors"
                            >
                              <td className="py-4 px-4">
                                <span className="inline-flex px-3 py-1 bg-primary/10 text-primary rounded-lg font-medium">
                                  {disease.code}
                                </span>
                              </td>
                              <td className="py-4 px-4 text-foreground font-medium">
                                {disease.name}
                              </td>
                              <td className="py-4 px-4 text-muted-foreground italic">
                                {disease.latinName}
                              </td>
                              <td className="py-4 px-4">
                                <span
                                  className={`px-2.5 py-1 rounded-full text-xs font-semibold uppercase ${
                                    disease.severity === "high"
                                      ? "bg-chart-5/10 text-chart-5"
                                      : disease.severity === "medium"
                                        ? "bg-chart-4/10 text-chart-4"
                                        : "bg-primary/10 text-primary"
                                  }`}
                                >
                                  {disease.severity}
                                </span>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => openEditModal(disease)}
                                    className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors cursor-pointer"
                                  >
                                    <Edit className="w-5 h-5" />
                                  </button>
                                  <button
                                    onClick={() => {
                                      setDeletingItemId(disease.id);
                                    }}
                                    className="p-2 hover:bg-chart-5/10 text-chart-5 rounded-lg transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-5 h-5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}

                {/* Symptoms Table */}
                {activeTab === "symptoms" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-primary/10">
                            <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
                              Kode
                            </th>
                            <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
                              Nama Gejala
                            </th>
                            <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
                              Kategori
                            </th>
                            <th className="text-right py-4 px-4 font-display font-semibold text-foreground">
                              Aksi
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {symptoms.map((symptom) => (
                            <tr
                              key={symptom.id}
                              className="border-b border-primary/5 hover:bg-primary/5 transition-colors"
                            >
                              <td className="py-4 px-4">
                                <span className="inline-flex px-3 py-1 bg-primary/10 text-primary rounded-lg font-medium">
                                  {symptom.code}
                                </span>
                              </td>
                              <td className="py-4 px-4 text-foreground font-medium">
                                {symptom.name}
                              </td>
                              <td className="py-4 px-4">
                                <span className="px-2.5 py-1 bg-neutral-100 text-neutral-700 rounded-full text-xs font-medium capitalize">
                                  {symptom.category}
                                </span>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => openEditModal(symptom)}
                                    className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors cursor-pointer"
                                  >
                                    <Edit className="w-5 h-5" />
                                  </button>
                                  <button
                                    onClick={() => handleDelete(symptom.id)}
                                    className="p-2 hover:bg-chart-5/10 text-chart-5 rounded-lg transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-5 h-5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}

                {/* Rules Table */}
                {activeTab === "rules" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-primary/10">
                            <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
                              Penyakit
                            </th>
                            <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
                              Gejala
                            </th>
                            <th className="text-center py-4 px-4 font-display font-semibold text-foreground">
                              Nilai CF
                            </th>
                            <th className="text-right py-4 px-4 font-display font-semibold text-foreground">
                              Aksi
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {rules.map((rule) => {
                            const disease = diseases.find(
                              (d) =>
                                d.id.toString() === rule.disease_id.toString(),
                            );
                            const symptom = symptoms.find(
                              (s) =>
                                s.id.toString() === rule.symptom_id.toString(),
                            );

                            return (
                              <tr
                                key={rule.id}
                                className="border-b border-primary/5 hover:bg-primary/5 transition-colors"
                              >
                                <td className="py-4 px-4">
                                  <span className="inline-flex px-3 py-1 bg-primary/10 text-primary rounded-lg font-medium text-sm">
                                    {disease
                                      ? `${disease.code} - ${disease.name}`
                                      : "Penyakit Terhapus"}
                                  </span>
                                </td>
                                <td className="py-4 px-4 text-foreground font-medium">
                                  {symptom
                                    ? `${symptom.code} - ${symptom.name}`
                                    : "Gejala Terhapus"}
                                </td>
                                <td className="py-4 px-4">
                                  <div className="flex items-center justify-center">
                                    <span className="px-4 py-2 bg-chart-4/10 text-chart-4 rounded-lg font-display font-semibold">
                                      {rule.cf.toFixed(2)}
                                    </span>
                                  </div>
                                </td>
                                <td className="py-4 px-4">
                                  <div className="flex items-center justify-end gap-2">
                                    <button
                                      onClick={() => openEditModal(rule)}
                                      className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors cursor-pointer"
                                    >
                                      <Edit className="w-5 h-5" />
                                    </button>
                                    <button
                                      onClick={() => handleDelete(rule.id)}
                                      className="p-2 hover:bg-chart-5/10 text-chart-5 rounded-lg transition-colors cursor-pointer"
                                    >
                                      <Trash2 className="w-5 h-5" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}

                {/* Regions Table - TAMBAHKAN INI */}
                {activeTab === "regions" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-primary/10">
                            <th className="text-left py-4 px-4 font-display font-semibold text-foreground">
                              Nama Kecamatan
                            </th>
                            <th className="text-right py-4 px-4 font-display font-semibold text-foreground">
                              Aksi
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {regions.map((region) => (
                            <tr
                              key={region.id}
                              className="border-b border-primary/5 hover:bg-primary/5 transition-colors"
                            >
                              <td className="py-4 px-4 text-foreground font-medium">
                                {region.name}
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => openEditModal(region)}
                                    className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors cursor-pointer"
                                  >
                                    <Edit className="w-5 h-5" />
                                  </button>
                                  <button
                                    onClick={() => setDeletingItemId(region.id)}
                                    className="p-2 hover:bg-chart-5/10 text-chart-5 rounded-lg transition-colors cursor-pointer"
                                  >
                                    <Trash2 className="w-5 h-5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </motion.div>
                )}
              </>
            )}
          </div>
        </motion.div>

        {/* Modal Form */}
        <AnimatePresence>
          {isOpenModal && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl my-8 relative"
              >
                <div className="flex items-center justify-between mb-6 border-b border-primary/10 pb-4">
                  <h3 className="font-display font-bold text-2xl text-foreground">
                    {editingItem ? "Ubah" : "Tambah"}{" "}
                    {tabs.find((t) => t.id === activeTab)?.label}
                  </h3>
                  <button
                    onClick={() => setIsOpenModal(false)}
                    className="p-2 hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
                  >
                    <X className="w-6 h-6 text-muted-foreground" />
                  </button>
                </div>

                <form
                  onSubmit={handleFormSubmit}
                  className="space-y-5 max-h-[70vh] overflow-y-auto pr-2"
                >
                  {/* DISEASE FORM FIELDS */}
                  {activeTab === "diseases" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            Kode
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="P001"
                            value={dCode}
                            onChange={(e) => setDCode(e.target.value)}
                            className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            Nama Penyakit
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Masukkan nama penyakit"
                            value={dName}
                            onChange={(e) => setDName(e.target.value)}
                            className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            Nama Latin
                          </label>
                          <input
                            type="text"
                            placeholder="Pyricularia oryzae"
                            value={dLatinName}
                            onChange={(e) => setDLatinName(e.target.value)}
                            className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            Tingkat Keparahan
                          </label>
                          <select
                            value={dSeverity}
                            onChange={(e) =>
                              setDSeverity(e.target.value as any)
                            }
                            className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
                          >
                            <option value="low">Rendah (Low)</option>
                            <option value="medium">Sedang (Medium)</option>
                            <option value="high">Tinggi (High)</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Deskripsi
                        </label>
                        <textarea
                          placeholder="Masukkan penjelasan penyakit..."
                          rows={3}
                          value={dDescription}
                          onChange={(e) => setDDescription(e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm resize-none"
                        ></textarea>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Penyebab (Satu per baris)
                        </label>
                        <textarea
                          placeholder="Kelembaban tinggi&#10;Curah hujan tinggi"
                          rows={3}
                          value={dCauses}
                          onChange={(e) => setDCauses(e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm resize-none font-mono"
                        ></textarea>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Rekomendasi Penanganan (Satu per baris)
                        </label>
                        <textarea
                          placeholder="Aplikasi fungisida berbahan aktif Tricyclazole&#10;Semprot dengan fungisida Isoprothiolane"
                          rows={3}
                          value={dTreatments}
                          onChange={(e) => setDTreatments(e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm resize-none font-mono"
                        ></textarea>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Rekomendasi Pencegahan (Satu per baris)
                        </label>
                        <textarea
                          placeholder="Gunakan varietas tahan penyakit&#10;Atur jarak tanam yang baik"
                          rows={3}
                          value={dPrevention}
                          onChange={(e) => setDPrevention(e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm resize-none font-mono"
                        ></textarea>
                      </div>
                    </div>
                  )}

                  {/* SYMPTOM FORM FIELDS */}
                  {activeTab === "symptoms" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            Kode
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="G001"
                            value={sCode}
                            onChange={(e) => setSCode(e.target.value)}
                            className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            Kategori
                          </label>
                          <select
                            value={sCategory}
                            onChange={(e) => setSCategory(e.target.value)}
                            className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
                          >
                            <option value="visual">
                              Visual (Daun, Bercak, warna)
                            </option>
                            <option value="kondisi">
                              Kondisi (Daun mengering, patah)
                            </option>
                            <option value="hama">
                              Hama (Wereng, serangga)
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Nama Gejala
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Masukkan detail gejala"
                          value={sName}
                          onChange={(e) => setSName(e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Keterangan Gejala
                        </label>
                        <textarea
                          placeholder="Bercak berbentuk bulat berwarna coklat..."
                          rows={4}
                          value={sDescription}
                          onChange={(e) => setSDescription(e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm resize-none"
                        ></textarea>
                      </div>
                    </div>
                  )}

                  {/* RULE FORM FIELDS */}
                  {activeTab === "rules" && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Penyakit
                        </label>
                        <select
                          required
                          value={rDiseaseId}
                          onChange={(e) => setRDiseaseId(e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
                        >
                          {diseases.map((d) => (
                            <option key={d.id} value={d.id}>
                              {d.code} - {d.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Gejala
                        </label>
                        <select
                          required
                          value={rSymptomId}
                          onChange={(e) => setRSymptomId(e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
                        >
                          {symptoms.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.code} - {s.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Certainty Factor (CF) Pakar (0.0 - 1.0)
                        </label>
                        <input
                          type="number"
                          required
                          min="0.0"
                          max="1.0"
                          step="0.05"
                          value={rCf}
                          onChange={(e) => setRCf(e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
                        />
                      </div>
                    </div>
                  )}

                  {/* REGION FORM FIELDS - TAMBAHKAN INI */}
                  {activeTab === "regions" && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Nama Kecamatan
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Masukkan nama kecamatan"
                          value={rName}
                          onChange={(e) => setRName(e.target.value)}
                          className="w-full px-4 py-3 bg-neutral-50 border border-primary/10 rounded-xl focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all text-sm"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4 border-t border-primary/10 pt-6 mt-6">
                    <button
                      type="button"
                      onClick={() => setIsOpenModal(false)}
                      className="flex-1 px-6 py-3.5 bg-neutral-100 text-neutral-700 rounded-xl font-medium hover:bg-neutral-200 transition-colors cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 px-6 py-3.5 bg-primary text-white rounded-xl font-display font-semibold hover:bg-primary/95 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          <span>Menyimpan...</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-5 h-5" />
                          <span>Simpan</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
          {isLogoutModalOpen && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl"
              >
                <div className="text-center">
                  <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-chart-5/10 flex items-center justify-center">
                    <LogOut className="w-8 h-8 text-chart-5" />
                  </div>

                  <h3 className="text-2xl font-bold mb-2">Konfirmasi Logout</h3>

                  <p className="text-muted-foreground mb-6">
                    Apakah Anda yakin ingin keluar dari panel admin?
                  </p>

                  <div className="flex gap-4">
                    <button
                      onClick={() => setIsLogoutModalOpen(false)}
                      className="flex-1 px-4 py-3 bg-neutral-100 rounded-xl hover:bg-neutral-200 transition"
                    >
                      Batal
                    </button>

                    <button
                      onClick={handleLogout}
                      className="flex-1 px-4 py-3 bg-chart-5 text-white rounded-xl hover:opacity-90 transition"
                    >
                      Ya, Keluar
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* DELETE CONFIRMATION MODAL */}
          {deletingItemId && (
            <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trash2 className="w-8 h-8 text-red-600" />
                  </div>

                  <h3 className="text-xl font-semibold mb-2">Hapus Data</h3>

                  <p className="text-gray-600 mb-6">
                    Apakah Anda yakin ingin menghapus data ini?
                  </p>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setDeletingItemId(null)}
                      className="flex-1 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
                    >
                      Batal
                    </button>

                    <button
                      onClick={() => handleDelete(deletingItemId)}
                      className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                    >
                      Ya, Hapus
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}