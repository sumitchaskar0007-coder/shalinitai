import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Corporation from '../pages/Corporation';
import Citizens from '../pages/Citizens';
import Business from '../pages/Business';
import Services from '../pages/Services';
import Complaints from '../pages/Complaints';
import Projects from '../pages/Projects';
import News from '../pages/News';
import Gallery from '../pages/Gallery';
import Contact from '../pages/Contact';
import Admin from '../pages/Admin';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="corporation" element={<Corporation />} />
        <Route path="citizens" element={<Citizens />} />
        <Route path="business" element={<Business />} />
        <Route path="services" element={<Services />} />
        <Route path="complaints" element={<Complaints />} />
        <Route path="projects" element={<Projects />} />
        <Route path="news" element={<News />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="contact" element={<Contact />} />
        <Route path="admin" element={<Admin />} />
      </Route>
    </Routes>
  );
}
