import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import AdminLayout from "./admin/AdminLayout";
import AdminLogin from "./admin/AdminLogin";
import AnnouncementsAdmin from "./admin/Announcements";
import ContactsAdmin from "./admin/Contacts";
import FestivalBannersAdmin from "./admin/FestivalBanners";
import Dashboard from "./admin/Dashboard";
import GalleryAdmin from "./admin/Gallery";
import ProductsAdmin from "./admin/Products";
import VideosAdmin from "./admin/Videos";
import FloatingAssistant from "./components/FloatingAssistant";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CropSolutions from "./pages/CropSolutions";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Videos from "./pages/Videos";
import ProtectedRoute from "./routes/ProtectedRoute";

function PublicLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <FloatingAssistant />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="crop-solutions" element={<CropSolutions />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="videos" element={<Videos />} />
        <Route path="contact" element={<Contact />} />
      </Route>

      <Route path="admin/login" element={<AdminLogin />} />
      <Route path="admin" element={<ProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<ProductsAdmin />} />
          <Route path="gallery" element={<GalleryAdmin />} />
          <Route path="videos" element={<VideosAdmin />} />
          <Route path="announcements" element={<AnnouncementsAdmin />} />
          <Route path="festival-banners" element={<FestivalBannersAdmin />} />
          <Route path="contacts" element={<ContactsAdmin />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}