import { NavLink } from 'react-router-dom';

const navigation = [
  { to: '/', label: 'Dashboard' },
  { to: '/jadval', label: 'Jadval' },
  { to: '/uy-vazifalari', label: 'Uy vazifalari' },
  { to: '/baholar', label: 'Baholar' },
  { to: '/sozlamalar', label: 'Sozlamalar' },
];

function Layout({ children, studentName, theme }) {
  return (
    <div className={`app-shell theme-${theme}`}>
      <aside className="sidebar">
        <div className="brand-card">
          <p className="brand-eyebrow">Maktab paneli</p>
          <h1>Elektron Kundalik</h1>
          <p className="brand-subtitle">{studentName}</p>
        </div>

        <nav className="nav-list">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="content">{children}</main>
    </div>
  );
}

export default Layout;
