import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Construction from './pages/Construction'
import RealEstate from './pages/RealEstate'
import ServiceDetail from './pages/ServiceDetail'
import Marketing from './pages/Marketing'
import Portfolio from './pages/Portfolio'
import CaseStudy from './pages/CaseStudy'
import Clients from './pages/Clients'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Contact from './pages/Contact'
import Properties from './pages/Properties'
import PropertyDetails from './pages/PropertyDetails'
import NotFound from './pages/NotFound'
import AdminApp from './admin/AdminApp'
import { useAnalytics } from './lib/analytics'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function Tracking() {
  useAnalytics()
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Tracking />
      <Routes>
        <Route path="admin/*" element={<AdminApp />} />
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="construction" element={<Construction />} />
          <Route path="construction/:slug" element={<ServiceDetail group="construction" />} />
          <Route path="real-estate" element={<RealEstate />} />
          <Route path="real-estate/:slug" element={<ServiceDetail group="real-estate" />} />
          <Route path="properties" element={<Properties />} />
          <Route path="properties/:id" element={<PropertyDetails />} />
          <Route path="marketing" element={<Marketing />} />
          <Route path="projects" element={<Portfolio />} />
          <Route path="projects/government" element={<Portfolio sector="Government" />} />
          <Route path="projects/private" element={<Portfolio sector="Private" />} />
          <Route path="projects/:slug" element={<CaseStudy />} />
          <Route path="clients" element={<Clients />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  )
}
