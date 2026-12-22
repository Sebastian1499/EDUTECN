import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Institucion from './pages/Institucion'
import Programas from './pages/Programas'
import Inscripciones from './pages/Inscripciones'
import InscripcionesBachillerato from './pages/InscripcionesBachillerato'
import Blog from './pages/Blog'
import Contacto from './pages/Contacto'
import NotFound from './pages/NotFound'
import { LanguageIndex, EnglishCourses, EnglishLevel, Toefl } from './pages/CentroIdiomas'
import { AdmissionIndex, AdmissionDetail } from './pages/Admisiones'
import { CommunityIndex, CommunityDetail } from './pages/Comunidad'
import { NewsIndex, NewsCategory } from './pages/Actualidad'
import { InstitutionPage, ProgramPage } from './pages/PortalPages'
import { institutionPages } from './data/portal'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="institucion" element={<Institucion />} />
        <Route path="institucion/:slug" element={<InstitutionPage pages={institutionPages} />} />
        <Route path="programas" element={<Programas />} />
        <Route path="programas/:slug" element={<ProgramPage />} />
        <Route path="centro-idiomas" element={<LanguageIndex />} />
        <Route path="centro-idiomas/cursos-ingles" element={<EnglishCourses />} />
        <Route path="centro-idiomas/cursos-ingles/:level" element={<EnglishLevel />} />
        <Route path="centro-idiomas/toefl" element={<Toefl />} />
        <Route path="admisiones" element={<AdmissionIndex />} />
        <Route path="admisiones/proceso-de-inscripcion" element={<Inscripciones />} />
        <Route path="admisiones/:slug" element={<AdmissionDetail />} />
        <Route path="comunidad" element={<CommunityIndex />} />
        <Route path="comunidad/:slug" element={<CommunityDetail />} />
        <Route path="noticias" element={<NewsIndex />} />
        <Route path="actualidad/:slug" element={<NewsCategory />} />
        <Route path="inscripciones" element={<Inscripciones />} />
        <Route path="inscripciones-bachillerato" element={<InscripcionesBachillerato />} />
        <Route path="blog" element={<Blog />} />
        <Route path="contacto" element={<Contacto />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
