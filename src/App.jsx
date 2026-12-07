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
import { EnglishCourses, EnglishLevel, Toefl } from './pages/CentroIdiomas'
import { InformationPage, ProgramPage, PublicationPage, SectionIndex } from './pages/PortalPages'
import { admissionPages, communityPages, institutionPages, languagePages, publicationPages } from './data/portal'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="institucion" element={<Institucion />} />
        <Route path="institucion/:slug" element={<InformationPage pages={institutionPages} />} />
        <Route path="programas" element={<Programas />} />
        <Route path="programas/:slug" element={<ProgramPage />} />
        <Route path="centro-idiomas" element={<SectionIndex title="Centro de Idiomas" description="Explora nuestros cursos de inglés e información sobre TOEFL." pages={languagePages} base="/centro-idiomas" />} />
        <Route path="centro-idiomas/cursos-ingles" element={<EnglishCourses />} />
        <Route path="centro-idiomas/cursos-ingles/:level" element={<EnglishLevel />} />
        <Route path="centro-idiomas/toefl" element={<Toefl />} />
        <Route path="admisiones" element={<SectionIndex title="Admisiones" description="Encuentra información para iniciar tu formación." pages={admissionPages} base="/admisiones" />} />
        <Route path="admisiones/proceso-de-inscripcion" element={<Inscripciones />} />
        <Route path="admisiones/:slug" element={<InformationPage pages={admissionPages} />} />
        <Route path="comunidad" element={<SectionIndex title="Comunidad" description="Espacios y recursos para nuestra comunidad educativa." pages={communityPages} base="/comunidad" />} />
        <Route path="comunidad/:slug" element={<InformationPage pages={communityPages} />} />
        <Route path="noticias" element={<SectionIndex title="Noticias y Eventos" description="Conoce la actualidad de nuestra comunidad educativa." pages={publicationPages} base="/actualidad" />} />
        <Route path="actualidad/:slug" element={<PublicationPage pages={publicationPages} />} />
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
