import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Book,
  Search,
  ChevronDown,
  Leaf,
  Bug,
  Droplets,
  Wind,
  AlertCircle,
  Loader2,
} from "lucide-react";

interface DiseaseInfo {
  id: string;
  code: string;
  name: string;
  latinName: string;
  symptoms: string[];
  causes: string[] | string;
  treatments: string[] | string;
  treatment?: string; // fallback
  prevention: string[] | string;
  severity: "low" | "medium" | "high";
}

export function KnowledgeBasePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [diseases, setDiseases] = useState<DiseaseInfo[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDiseases = async () => {
      try {
        const response = await fetch("http://localhost:5001/api/diseases");
        if (response.ok) {
          const data = await response.json();
          setDiseases(data);
        }
      } catch (err) {
        console.error("Gagal memuat data penyakit:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDiseases();
  }, []);

  const filteredDiseases = diseases.filter(
    (disease) =>
      disease.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      disease.latinName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      disease.symptoms?.some((s) =>
        s.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-chart-5/10 text-chart-5 border-chart-5/20";
      case "medium":
        return "bg-chart-4/10 text-chart-4 border-chart-4/20";
      case "low":
        return "bg-primary/10 text-primary border-primary/20";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const getSeverityLabel = (severity: string) => {
    switch (severity) {
      case "high":
        return "Tinggi";
      case "medium":
        return "Sedang";
      case "low":
        return "Rendah";
      default:
        return severity;
    }
  };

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
            <Book className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Pengetahuan Dasar
            </span>
          </div>

          <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-4">
            Informasi Penyakit Padi
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Informasi lengkap tentang penyakit padi, gejala, penyebab, dan
            penanganannya
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Cari penyakit atau gejala..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-6 py-5 bg-white border-2 border-primary/10 rounded-2xl text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors text-lg shadow-lg"
            />
          </div>
        </motion.div>

        {/* Stats */}
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-2 gap-4 mb-8"
          >
            {[
              {
                label: "Total Penyakit",
                value: diseases.length,
                icon: Leaf,
                color: "primary",
              },
              /* {
                label: "Tingkat Tinggi",
                value: diseases.filter((d) => d.severity === "high").length,
                icon: AlertCircle,
                color: "chart-5",
              }, */
              {
                label: "Hasil Pencarian",
                value: filteredDiseases.length,
                icon: Search,
                color: "primary",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="bg-white rounded-2xl p-6 border border-primary/10 shadow-lg text-center"
              >
                <div className={`inline-flex p-3 bg-${stat.color}/10 rounded-xl mb-3`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}`} strokeWidth={2} />
                </div>
                <div className={`font-display font-bold text-3xl text-${stat.color} mb-1`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Disease List */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-primary/10 shadow-lg">
              <Loader2 className="w-10 h-10 text-primary animate-spin mb-4" />
              <p className="text-muted-foreground font-display font-medium">
                Memuat basis pengetahuan...
              </p>
            </div>
          ) : filteredDiseases.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-2xl p-12 text-center border border-primary/10"
            >
              <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground text-lg">
                Tidak ada hasil yang ditemukan untuk "{searchQuery}"
              </p>
            </motion.div>
          ) : (
            filteredDiseases.map((disease, index) => {
              const causesText = Array.isArray(disease.causes)
                ? disease.causes.join(". ")
                : disease.causes || "";
              const treatmentsText = Array.isArray(disease.treatments)
                ? disease.treatments.join(". ")
                : disease.treatment || (disease.treatments as string) || "";
              const preventionText = Array.isArray(disease.prevention)
                ? disease.prevention.join(". ")
                : disease.prevention || "";

              return (
                <motion.div
                  key={disease.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-2xl border-2 border-primary/10 overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                >
                  {/* Header */}
                  <button
                    onClick={() =>
                      setExpandedId(expandedId === disease.id ? null : disease.id)
                    }
                    className="w-full px-8 py-6 flex items-center justify-between hover:bg-primary/5 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary/10 rounded-xl">
                        <Leaf className="w-6 h-6 text-primary" strokeWidth={2} />
                      </div>

                      <div className="text-left">
                        <h3 className="font-display font-semibold text-xl text-foreground mb-1">
                          {disease.name}
                        </h3>
                        <p className="text-sm italic text-muted-foreground">
                          {disease.latinName}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      

                      <motion.div
                        animate={{ rotate: expandedId === disease.id ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="w-6 h-6 text-muted-foreground" />
                      </motion.div>
                    </div>
                  </button>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {expandedId === disease.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-primary/10"
                      >
                        <div className="px-8 py-6 space-y-6">
                          {/* Symptoms */}
                          <div>
                            <h4 className="font-display font-semibold text-lg text-foreground mb-3 flex items-center gap-2">
                              <AlertCircle className="w-5 h-5 text-chart-5" />
                              Gejala
                            </h4>
                            <ul className="space-y-2">
                              {disease.symptoms.map((symptom, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-3 text-muted-foreground"
                                >
                                  <div className="mt-2 w-1.5 h-1.5 rounded-full bg-chart-5 flex-shrink-0"></div>
                                  <span>{symptom}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Causes */}
                          <div>
                            <h4 className="font-display font-semibold text-lg text-foreground mb-3 flex items-center gap-2">
                              <Bug className="w-5 h-5 text-chart-4" />
                              Penyebab
                            </h4>
                            <p className="text-muted-foreground leading-relaxed">
                              {causesText}
                            </p>
                          </div>

                          {/* Treatment */}
                          <div>
                            <h4 className="font-display font-semibold text-lg text-foreground mb-3 flex items-center gap-2">
                              <Droplets className="w-5 h-5 text-primary" />
                              Penanganan
                            </h4>
                            <p className="text-muted-foreground leading-relaxed bg-primary/5 p-4 rounded-xl">
                              {treatmentsText}
                            </p>
                          </div>

                          {/* Prevention */}
                          <div>
                            <h4 className="font-display font-semibold text-lg text-foreground mb-3 flex items-center gap-2">
                              <Wind className="w-5 h-5 text-secondary" />
                              Pencegahan
                            </h4>
                            <p className="text-muted-foreground leading-relaxed">
                              {preventionText}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
// >
//       </div>
//     </div>
//   );
// }
