import { Link, useLocation } from 'react-router-dom';
import { navigation } from '../data/portal';
import { englishLevels } from '../data/idiomas';

export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return null;

  const lookupPath = path === '/admisiones/proceso-de-inscripcion' ? '/inscripciones' : path;
  const level = englishLevels.find((item) => path === `/centro-idiomas/cursos-ingles/${item.slug}`);
  const group = navigation.find((item) =>
    item.to === lookupPath || item.children?.some((child) => child.to === lookupPath),
  );
  const parent = group || navigation.find((item) =>
    item.to !== '/' && path.startsWith(`${item.to}/`),
  ) || (path === '/inscripciones-bachillerato'
    ? navigation.find((item) => item.to === '/admisiones')
    : undefined) || (path.startsWith('/actualidad/') || path === '/blog'
    ? navigation.find((item) => item.to === '/noticias')
    : undefined);
  const child = group?.children?.find((item) => item.to === lookupPath);
  const current = group?.to === lookupPath
    ? group.label
    : child?.label || (level ? `Nivel ${level.name}` : path === '/inscripciones-bachillerato' ? 'Inscripciones Bachillerato' : path === '/blog' ? 'Blog' : 'Página no encontrada');
  const showParent = parent && parent.to !== lookupPath;

  return (
    <nav aria-label="Migas de pan" className="bg-white">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-6 py-4 text-sm">
        <li><Link className="text-primary hover:underline" to="/">Inicio</Link></li>
        {showParent && (
          <li className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            <Link className="text-primary hover:underline" to={parent.to}>{parent.label}</Link>
          </li>
        )}
        {level && (
          <li className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            <Link className="text-primary hover:underline" to="/centro-idiomas/cursos-ingles">Cursos de Inglés</Link>
          </li>
        )}
        <li className="flex items-center gap-2">
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-secondary">{current}</span>
        </li>
      </ol>
    </nav>
  );
}
