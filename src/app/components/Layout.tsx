import { Outlet, Link, useLocation, ScrollRestoration } from "react-router";
import { Wheat, Home, Stethoscope, Book, Settings, BarChart3 } from "lucide-react";
import { motion } from "motion/react";

export function Layout() {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Beranda", icon: Home },
    { path: "/diagnosa", label: "Diagnosa", icon: Stethoscope },
    { path: "/pengetahuan", label: "Pengetahuan", icon: Book },
    { path: "/statistik", label: "Statistik", icon: BarChart3 }, // Tambahkan ini
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };


  return (
    <div className="min-h-screen flex flex-col">
      <ScrollRestoration />
      {/* Navbar */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/80 backdrop-blur-md border-b border-primary/15 sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-md group-hover:blur-lg transition-all"></div>
                <div className="relative bg-gradient-to-br from-primary to-primary/80 p-3 rounded-2xl shadow-lg group-hover:shadow-xl transition-all">
                  <Wheat className="w-7 h-7 text-white" strokeWidth={2.5} />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl text-primary tracking-tight">
                  PadiWaras
                </span>
                <span className="text-xs text-muted-foreground -mt-0.5">
                  Sistem Pakar Diagnosa
                </span>
              </div>
            </Link>

            {/* Navigation */}
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="relative group"
                  >
                    {active && (
                      <motion.div
                        layoutId="active-nav"
                        className="absolute inset-0 bg-primary/10 rounded-xl"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <div className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl transition-colors ${
                      active
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}>
                      <Icon className="w-4 h-4" strokeWidth={2} />
                      <span className="font-medium">{item.label}</span>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button className="p-2 rounded-xl hover:bg-muted/50 text-muted-foreground">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-primary/15 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-primary to-primary/80 p-2.5 rounded-xl shadow">
                <Wheat className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <p className="font-display font-semibold text-primary">PadiWaras</p>
                <p className="text-sm text-muted-foreground">
                  Membantu petani mendiagnosa penyakit padi
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 PadiWaras. Menggunakan metode Certainty Factor.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
