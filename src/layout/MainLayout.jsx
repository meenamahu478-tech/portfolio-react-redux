import { Link, Outlet } from "react-router-dom";

function MainLayout() {
  return (
    <>
      <nav className="flex gap-6 p-4 bg-black text-white">
        <Link to="/">Home</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="p-6">
        <Outlet />
      </div>

      <footer className="p-4 text-center bg-gray-800 text-white">
        © 2026 Portfolio
      </footer>
    </>
  );
}

export default MainLayout;