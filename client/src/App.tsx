import { CreateVfxPage } from "./pages/CreateVfxPage";
import { CatalogPage } from "./pages/CatalogPage";
import { Routes, Route, NavLink, Link} from 'react-router';

export default function App() {
  return (
    <>
      <header>
        <nav>
          <strong>Ktalog</strong>
          <NavLink to="/" end>Catalog</NavLink>
          <Link to="/create">+ New VFX</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/create" element={<CreateVfxPage />} />
      </Routes>
    </>
  );
}