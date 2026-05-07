import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Rooms from "./pages/Rooms";
import RoomDetail from "./pages/RoomDetail";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import AdminPortalLogin from "./pages/AdminPortalLogin";
import AdminDashboard from "./pages/AdminDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import GuestDashboard from "./pages/GuestDashboard";
import BillingPage from "./pages/BillingPage";
import CustomCursor from "./components/CustomCursor";
import ProtectedRoute from "./components/ProtectedRoute";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const hideLayout = pathname === "/auth" || pathname === "/ls-admin-portal";

  return (
    <>
      <CustomCursor />
      <ScrollToTop />
      {!hideLayout && <Navbar />}
      <main>
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/rooms"       element={<Rooms />} />
          <Route path="/rooms/:id"   element={<RoomDetail />} />
          <Route path="/about"       element={<About />} />
          <Route path="/contact"     element={<Contact />} />
          <Route path="/auth"        element={<Auth />} />
          <Route path="/ls-admin-portal" element={<AdminPortalLogin />} />
          
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/dashboard" element={
            <ProtectedRoute allowedRoles={['guest']}>
              <GuestDashboard />
            </ProtectedRoute>
          } />

          <Route path="/billing/:id" element={
            <ProtectedRoute allowedRoles={['guest', 'admin', 'receptionist']}>
              <BillingPage />
            </ProtectedRoute>
          } />

          <Route path="/staff" element={
            <ProtectedRoute allowedRoles={['receptionist', 'housekeeping', 'maintenance', 'manager', 'admin']}>
              <StaffDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      {!hideLayout && <Footer />}
    </>
  );
}
