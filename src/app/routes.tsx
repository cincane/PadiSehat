// import { createBrowserRouter, Navigate } from "react-router";
// import { Layout } from "./components/Layout";
// import { LandingPage } from "./pages/LandingPage";
// import { DiagnosisPage } from "./pages/DiagnosisPage";
// import { ResultPage } from "./pages/ResultPage";
// import { KnowledgeBasePage } from "./pages/KnowledgeBasePage";
// import { AdminPage } from "./pages/AdminPage";
// import { LoginPage } from "./pages/LoginPage";
// import { ProtectedRoute } from "./components/ProtectedRoute";


// // Redirect logic helper for /admin path
// function AdminRedirect() {
//   const token = localStorage.getItem("admin_token");
//   if (token) {
//     return <Navigate to="/admin/dashboard" replace />;
//   }
//   return <Navigate to="/admin/login" replace />;
// }

// export const router = createBrowserRouter([
//   {
//     path: "/",
//     Component: Layout,
//     children: [
//       { index: true, Component: LandingPage },
//       { path: "diagnosa", Component: DiagnosisPage },
//       { path: "hasil", Component: ResultPage },
//       { path: "pengetahuan", Component: KnowledgeBasePage },
//     ],
//   },
//   {
//     path: "/admin",
//     children: [
//       { index: true, Component: AdminRedirect },
//       { path: "login", Component: LoginPage },
//       {
//         path: "dashboard",
//         element: (
//           <ProtectedRoute>
//             <AdminPage />
//           </ProtectedRoute>
//         ),
//       },
//     ],
//   },
//   {
//     path: "/dashboard",
//     element: (
//       <ProtectedRoute>
//         <AdminPage />
//       </ProtectedRoute>
//     ),
//   },
// ]);


import { createBrowserRouter, Navigate } from "react-router";
import { Layout } from "./components/Layout";
import { LandingPage } from "./pages/LandingPage";
import { DiagnosisPage } from "./pages/DiagnosisPage";
import { ResultPage } from "./pages/ResultPage";
import { KnowledgeBasePage } from "./pages/KnowledgeBasePage";
import { AdminPage } from "./pages/AdminPage";
import { LoginPage } from "./pages/LoginPage";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { StatisticsPage } from "./pages/StatisticsPage";

// Redirect logic helper for /admin path
function AdminRedirect() {
  const token = localStorage.getItem("admin_token");
  if (token) {
    return <Navigate to="/admin/dashboard" replace />;
  }
  return <Navigate to="/admin/login" replace />;
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: LandingPage },
      { path: "diagnosa", Component: DiagnosisPage },
      { path: "hasil", Component: ResultPage },
      { path: "pengetahuan", Component: KnowledgeBasePage },
      { path: "statistik", Component: StatisticsPage }, // Tambahkan ini
    ],
  },
  {
    path: "/admin",
    children: [
      { index: true, Component: AdminRedirect },
      { path: "login", Component: LoginPage },
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <AdminPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <AdminPage />
      </ProtectedRoute>
    ),
  },
]);