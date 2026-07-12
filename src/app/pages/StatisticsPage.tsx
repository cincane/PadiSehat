// import { useState, useEffect } from "react";
// import { motion } from "motion/react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";
// import {
//   MapPin,
//   TrendingUp,
//   AlertCircle,
//   Loader2,
// } from "lucide-react";

// interface StatisticsData {
//   [regionName: string]: {
//     region_id: string;
//     diseases: {
//       disease_id: string;
//       disease_code: string;
//       disease_name: string;
//       total_cases: number;
//       avg_certainty: number;
//     }[];
//   };
// }

// const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

// export function StatisticsPage() {
//   const [statistics, setStatistics] = useState<StatisticsData>({});
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchStatistics = async () => {
//       const token = localStorage.getItem("admin_token");
//       if (!token) {
//         setError("Silakan login terlebih dahulu");
//         setIsLoading(false);
//         return;
//       }

//       try {
//         const response = await fetch("http://localhost:5001/api/regions/statistics", {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         if (response.ok) {
//           const data = await response.json();
//           setStatistics(data);
//         } else if (response.status === 401) {
//           setError("Sesi Anda telah berakhir, silakan login kembali");
//         } else {
//           setError("Gagal memuat data statistik");
//         }
//       } catch (err) {
//         setError("Gagal menghubungi server");
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchStatistics();
//   }, []);

//   // Prepare data for bar chart
//   const prepareBarChartData = () => {
//     const chartData: { name: string; [key: string]: string | number }[] = [];
//     const allDiseases = new Set<string>();

//     // Collect all diseases
//     Object.values(statistics).forEach(region => {
//       region.diseases.forEach(disease => {
//         allDiseases.add(disease.disease_name);
//       });
//     });

//     // Prepare data
//     Object.entries(statistics).forEach(([regionName, region]) => {
//       const dataPoint: { name: string; [key: string]: string | number } = { name: regionName };
//       region.diseases.forEach(disease => {
//         dataPoint[disease.disease_name] = disease.total_cases;
//       });
//       chartData.push(dataPoint);
//     });

//     return chartData;
//   };

//   // Prepare data for pie chart (total by region)
//   const preparePieChartData = () => {
//     return Object.entries(statistics).map(([regionName, region]) => ({
//       name: regionName,
//       value: region.diseases.reduce((sum, d) => sum + d.total_cases, 0),
//     }));
//   };

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-b from-primary/5 to-transparent py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex flex-col items-center justify-center py-20 bg-white/80 backdrop-blur-md rounded-2xl border border-primary/10 shadow-lg">
//             <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
//             <p className="text-muted-foreground font-display font-medium">
//               Memuat data statistik...
//             </p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen bg-gradient-to-b from-primary/5 to-transparent py-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="bg-white rounded-2xl p-8 border border-chart-5/20 shadow-lg">
//             <div className="flex items-center gap-3 text-chart-5">
//               <AlertCircle className="w-6 h-6" />
//               <p className="font-semibold">{error}</p>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   const barData = prepareBarChartData();
//   const pieData = preparePieChartData();

//   return (
//     <div className="min-h-screen bg-gradient-to-b from-primary/5 to-transparent py-12">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="mb-12"
//         >
//           <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
//             <TrendingUp className="w-4 h-4 text-primary" />
//             <span className="text-sm font-medium text-primary">
//               Statistik Penyakit
//             </span>
//           </div>

//           <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-3">
//             Rekapan Penyakit per Kecamatan
//           </h1>
//           <p className="text-lg text-muted-foreground">
//             Analisis sebaran penyakit padi berdasarkan kecamatan di Kabupaten Sleman
//           </p>
//         </motion.div>

//         {/* Pie Chart - Total Cases by Region */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.1 }}
//           className="bg-white rounded-2xl p-6 border border-primary/10 shadow-lg mb-8"
//         >
//           <h2 className="font-display font-semibold text-xl text-foreground mb-6">
//             Total Kasus per Kecamatan
//           </h2>
//           <div className="h-[400px]">
//             <ResponsiveContainer width="100%" height="100%">
//               <PieChart>
//                 <Pie
//                   data={pieData}
//                   cx="50%"
//                   cy="50%"
//                   labelLine={false}
//                   label={(entry) => `${entry.name}: ${entry.value}`}
//                   outerRadius={150}
//                   fill="#8884d8"
//                   dataKey="value"
//                 >
//                   {pieData.map((entry, index) => (
//                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                   ))}
//                 </Pie>
//                 <Tooltip />
//                 <Legend />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </motion.div>

//         {/* Bar Chart - Diseases by Region */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.2 }}
//           className="bg-white rounded-2xl p-6 border border-primary/10 shadow-lg"
//         >
//           <h2 className="font-display font-semibold text-xl text-foreground mb-6">
//             Sebaran Penyakit per Kecamatan
//           </h2>
//           <div className="h-[500px]">
//             <ResponsiveContainer width="100%" height="100%">
//               <BarChart data={barData}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="name" />
//                 <YAxis />
//                 <Tooltip />
//                 <Legend />
//                 {Object.keys(barData[0] || {})
//                   .filter(key => key !== "name")
//                   .map((disease, index) => (
//                     <Bar
//                       key={disease}
//                       dataKey={disease}
//                       fill={COLORS[index % COLORS.length]}
//                     />
//                   ))}
//               </BarChart>
//             </ResponsiveContainer>
//           </div>
//         </motion.div>

//         {/* Summary Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
//           {Object.entries(statistics).map(([regionName, region], index) => {
//             const totalCases = region.diseases.reduce((sum, d) => sum + d.total_cases, 0);
//             const topDisease = region.diseases.sort((a, b) => b.total_cases - a.total_cases)[0];

//             return (
//               <motion.div
//                 key={regionName}
//                 initial={{ opacity: 0, scale: 0.9 }}
//                 animate={{ opacity: 1, scale: 1 }}
//                 transition={{ delay: 0.3 + index * 0.05 }}
//                 className="bg-white rounded-2xl p-6 border border-primary/10 shadow-lg"
//               >
//                 <div className="flex items-center gap-3 mb-4">
//                   <div className="p-2 bg-primary/10 rounded-lg">
//                     <MapPin className="w-5 h-5 text-primary" />
//                   </div>
//                   <h3 className="font-display font-semibold text-lg text-foreground">
//                     {regionName}
//                   </h3>
//                 </div>

//                 <div className="space-y-2">
//                   <div className="flex justify-between text-sm">
//                     <span className="text-muted-foreground">Total Kasus:</span>
//                     <span className="font-semibold text-primary">{totalCases}</span>
//                   </div>
//                   {topDisease && (
//                     <div className="flex justify-between text-sm">
//                       <span className="text-muted-foreground">Penyakit Terbanyak:</span>
//                       <span className="font-semibold">{topDisease.disease_name}</span>
//                     </div>
//                   )}
//                 </div>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// }


import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  MapPin,
  TrendingUp,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface StatisticsData {
  [regionName: string]: {
    region_id: string;
    diseases: {
      disease_id: string;
      disease_code: string;
      disease_name: string;
      total_cases: number;
      avg_certainty: number;
    }[];
  };
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

export function StatisticsPage() {
  const [statistics, setStatistics] = useState<StatisticsData>({});
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatistics = async () => {
      const token = localStorage.getItem("admin_token");
      if (!token) {
        setError("Silakan login terlebih dahulu");
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetch("http://localhost:5001/api/regions/statistics", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setStatistics(data);
        } else if (response.status === 401) {
          setError("Sesi Anda telah berakhir, silakan login kembali");
        } else {
          setError("Gagal memuat data statistik");
        }
      } catch (err) {
        setError("Gagal menghubungi server");
      } finally {
        setIsLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  // Prepare data for bar chart - FILTER region yang tidak punya data
  const prepareBarChartData = () => {
    const chartData: { name: string; [key: string]: string | number }[] = [];
    const allDiseases = new Set<string>();

    // Collect all diseases
    Object.values(statistics).forEach(region => {
      region.diseases.forEach(disease => {
        allDiseases.add(disease.disease_name);
      });
    });

    // Prepare data - HANYA region yang punya total_cases > 0
    Object.entries(statistics).forEach(([regionName, region]) => {
      const totalCases = region.diseases.reduce((sum, d) => sum + d.total_cases, 0);
      
      // 🔥 SKIP region yang total kasusnya 0
      if (totalCases === 0) return;

      const dataPoint: { name: string; [key: string]: string | number } = { name: regionName };
      region.diseases.forEach(disease => {
        dataPoint[disease.disease_name] = disease.total_cases;
      });
      chartData.push(dataPoint);
    });

    return chartData;
  };

  // Prepare data for pie chart - FILTER yang nilainya 0
  const preparePieChartData = () => {
    return Object.entries(statistics)
      .map(([regionName, region]) => ({
        name: regionName,
        value: region.diseases.reduce((sum, d) => sum + d.total_cases, 0),
      }))
      .filter(item => item.value > 0); // 🔥 HANYA yang punya kasus > 0
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center py-20 bg-white/80 backdrop-blur-md rounded-2xl border border-primary/10 shadow-lg">
            <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
            <p className="text-muted-foreground font-display font-medium">
              Memuat data statistik...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary/5 to-transparent py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 border border-chart-5/20 shadow-lg">
            <div className="flex items-center gap-3 text-chart-5">
              <AlertCircle className="w-6 h-6" />
              <p className="font-semibold">{error}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const barData = prepareBarChartData();
  const pieData = preparePieChartData();

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-transparent py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Statistik Penyakit
            </span>
          </div>

          <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-3">
            Rekapan Penyakit per Kecamatan
          </h1>
          <p className="text-lg text-muted-foreground">
            Analisis sebaran penyakit padi berdasarkan kecamatan di Kabupaten Sleman
          </p>
        </motion.div>

        {/* Pie Chart - Total Cases by Region */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl p-6 border border-primary/10 shadow-lg mb-8"
        >
          <h2 className="font-display font-semibold text-xl text-foreground mb-6">
            Total Kasus per Kecamatan
          </h2>
          {pieData.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground">
              Belum ada data kasus penyakit
            </div>
          ) : (
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry) => `${entry.name}: ${entry.value}`}
                    outerRadius={150}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </motion.div>

        {/* Bar Chart - Diseases by Region */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-6 border border-primary/10 shadow-lg"
        >
          <h2 className="font-display font-semibold text-xl text-foreground mb-6">
            Sebaran Penyakit per Kecamatan
          </h2>
          {barData.length === 0 ? (
            <div className="text-center py-10 text-muted-foreground">
              Belum ada data kasus penyakit
            </div>
          ) : (
            <div className="h-[500px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  {Object.keys(barData[0] || {})
                    .filter(key => key !== "name")
                    .map((disease, index) => (
                      <Bar
                        key={disease}
                        dataKey={disease}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </motion.div>

        {/* Summary Cards - HANYA yang punya kasus */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {Object.entries(statistics)
            .filter(([_, region]) => {
              const totalCases = region.diseases.reduce((sum, d) => sum + d.total_cases, 0);
              return totalCases > 0; // 🔥 HANYA yang punya kasus
            })
            .map(([regionName, region], index) => {
              const totalCases = region.diseases.reduce((sum, d) => sum + d.total_cases, 0);
              const topDisease = region.diseases.sort((a, b) => b.total_cases - a.total_cases)[0];

              return (
                <motion.div
                  key={regionName}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className="bg-white rounded-2xl p-6 border border-primary/10 shadow-lg"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-foreground">
                      {regionName}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Kasus:</span>
                      <span className="font-semibold text-primary">{totalCases}</span>
                    </div>
                    {topDisease && topDisease.total_cases > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Penyakit Terbanyak:</span>
                        <span className="font-semibold">{topDisease.disease_name}</span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
        </div>

        {/* Jika tidak ada data sama sekali */}
        {Object.values(statistics).every(region => 
          region.diseases.reduce((sum, d) => sum + d.total_cases, 0) === 0
        ) && (
          <div className="text-center py-10 text-muted-foreground mt-8">
            Belum ada data diagnosa yang tercatat
          </div>
        )}
      </div>
    </div>
  );
}