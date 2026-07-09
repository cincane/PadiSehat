import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Sprout,
  Zap,
  Target,
  Shield,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

export function LandingPage() {
  const features = [
    {
      icon: Zap,
      title: "Cepat & Praktis",
      description: "Dapatkan hasil diagnosa dalam hitungan detik",
    },
    {
      icon: Target,
      title: "Akurat",
      description: "Menggunakan metode Certainty Factor yang terpercaya",
    },
    {
      icon: Shield,
      title: "Terpercaya",
      description: "Berbasis pengetahuan ahli pertanian",
    },
    {
      icon: Sprout,
      title: "Mudah Digunakan",
      description: "Interface sederhana untuk semua kalangan",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Pilih Gejala",
      description: "Centang gejala yang terlihat pada tanaman padi Anda",
    },
    {
      number: "02",
      title: "Tentukan Keyakinan",
      description: "Geser slider untuk menunjukkan tingkat keyakinan Anda",
    },
    {
      number: "03",
      title: "Lihat Hasil",
      description: "Sistem akan mendiagnosa penyakit dan memberikan solusi",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-secondary/10 to-transparent">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(46,125,50,0.08),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(165,214,167,0.08),transparent_50%)]"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-28">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6"
              >
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                <span className="text-sm font-medium text-primary">
                  Sistem Pakar Penyakit Daun Padi
                </span>
              </motion.div>

              <h1 className="font-display font-bold text-5xl md:text-6xl text-foreground leading-tight mb-6">
                Sistem Pakar
                <span className="block text-primary mt-2">
                  Diagnosa Penyakit Daun Padi
                </span>
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-xl">
                Menggunakan metode{" "}
                <strong className="text-foreground">Certainty Factor</strong>{" "}
                untuk membantu petani mendeteksi penyakit padi secara dini dan
                akurat.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/diagnosa">
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative px-8 py-4 bg-primary text-white rounded-2xl font-display font-semibold text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all flex items-center justify-center gap-2 w-full sm:w-auto"
                  >
                    <span>Mulai Diagnosa</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>

                <Link to="/pengetahuan">
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-4 bg-white border-2 border-primary/20 text-primary rounded-2xl font-display font-semibold text-lg hover:bg-primary/5 transition-all w-full sm:w-auto"
                  >
                    Informasi Penyakit Padi
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            {/* Right Illustration */}
            {/* Right Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              whileHover={{
                scale: 1.05,
                rotate: -2,
                y: -8,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="flex items-center justify-center cursor-pointer"
            >
              <img
                src="src/app/components/img/padi.png"
                alt="Padi"
                className="
                            w-[550px]
                            h-[450px]
                            object-cover
                            rounded-[2.5rem]
                            shadow-2xl
                            transition-all
                            duration-500
                          "
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl text-foreground mb-4">
            Mengapa Memilih PadiSehat?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Platform terpercaya untuk diagnosa penyakit padi dengan teknologi
            terkini
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative bg-white rounded-3xl p-8 border border-primary/10 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <div className="relative">
                <div className="inline-flex p-4 bg-primary/10 rounded-2xl mb-6 group-hover:bg-primary/20 transition-colors">
                  <feature.icon
                    className="w-8 h-8 text-primary"
                    strokeWidth={2}
                  />
                </div>

                <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gradient-to-b from-transparent via-primary/5 to-transparent py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-bold text-4xl text-foreground mb-4">
              Cara Menggunakan
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tiga langkah mudah untuk mendiagnosa penyakit tanaman padi Anda
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-16 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>

            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="relative"
              >
                <div className="bg-white rounded-3xl p-8 border border-primary/10 shadow-lg relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative">
                      <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-lg"></div>
                      <div className="relative font-display font-bold text-5xl text-primary/20">
                        {step.number}
                      </div>
                    </div>
                    <CheckCircle
                      className="w-8 h-8 text-primary"
                      strokeWidth={2}
                    />
                  </div>

                  <h3 className="font-display font-semibold text-2xl text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-center mt-12"
          >
            <Link to="/diagnosa">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="group px-10 py-5 bg-primary text-white rounded-2xl font-display font-semibold text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all inline-flex items-center gap-3"
              >
                <span>Coba Sekarang</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
