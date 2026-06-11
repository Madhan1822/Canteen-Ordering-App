import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import "./styles/global.css";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import LoginPage from "./pages/Login";
import RegisterPage from "./pages/Register";
import MenuPage from "./pages/MenuPage";
import CartPage from "./pages/CartPage";
import UserOrdersPage from "./pages/UserOrders";
import EditProfilePage from "./pages/EditProfile";
import AdminOrders from "./pages/AdminOrders";
import AdminMenu from "./pages/AdminMenu";
import AdminStats from "./pages/AdminStats";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Header />
          <Navbar />
          <main className="app-content">
            <Routes>
              {/* Public */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* User only */}
              <Route path="/menu" element={
                <ProtectedRoute role="user"><MenuPage /></ProtectedRoute>
              } />
              <Route path="/cart" element={
                <ProtectedRoute role="user"><CartPage /></ProtectedRoute>
              } />
              <Route path="/my-orders" element={
                <ProtectedRoute role="user"><UserOrdersPage /></ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute><EditProfilePage /></ProtectedRoute>
              } />

              {/* Admin only */}
              <Route path="/admin/orders" element={
                <ProtectedRoute role="admin"><AdminOrders /></ProtectedRoute>
              } />
              <Route path="/admin/menu" element={
                <ProtectedRoute role="admin"><AdminMenu /></ProtectedRoute>
              } />
              <Route path="/admin/stats" element={
                <ProtectedRoute role="admin"><AdminStats /></ProtectedRoute>
              } />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
