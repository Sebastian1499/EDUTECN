import { Link, useLocation } from 'react-router-dom';
import { navigation } from '../data/portal';

export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return null;

  const lookupPath = path === '/admisiones/proceso-de-inscripcion' ? '/inscripciones' : path;
  const group = navigation.find((item) =>
    item.to === lookupPath || item.children?.some((child) => child.to === lookupPath),
  );
  const parent = group || navigation.find((item) =>
    item.to !== '/' && path.startsWith(`${item.to}/`),
  ) || (path.startsWith('/actualidad/') || path === '/blog'
    ? navigation.find((item) => item.to === '/noticias')
    : undefined);
  const child = group?.children?.find((item) => item.to === lookupPath);
  const current = group?.to === lookupPath
    ? group.label
    : child?.label || (path === '/blog' ? 'Blog' : 'Página no encontrada');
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
        <li className="flex items-center gap-2">
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-secondary">{current}</span>
        </li>
      </ol>
    </nav>
  );
}
