import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import ProfilePage from './pages/Profile/ProfilePage';
import HomePage from './pages/Home/HomePage';
import BrowsePage from './pages/Browse/BrowsePage';
import WatchPage from './pages/Watch/WatchPage';
import SearchPage from './pages/Search/SearchPage';

/**
 * App — root component.
 * Sets up routing and conditionally shows Navbar
 * (hidden on the profile selection page).
 */
export default function App() {
  const location = useLocation();

  // Hide navbar on the profile selection page
  const showNavbar = location.pathname !== '/';

  return (
    <>
      {showNavbar && <Navbar />}

      <Routes>
        <Route path="/" element={<ProfilePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/browse" element={<BrowsePage />} />
        <Route path="/watch/:id" element={<WatchPage />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </>
  );
}
