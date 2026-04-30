import { useNavigate } from 'react-router-dom';
import ProfileCard from '../../components/ProfileCard/ProfileCard';
import { saveProfile } from '../../utils/storage';
import './ProfilePage.css';

// Mock profiles
const PROFILES = [
  { id: 1, name: 'Jyoti', avatar: '🦊', color: '#e50914' },
  { id: 2, name: 'Guest', avatar: '🐱', color: '#1ce783' },
  { id: 3, name: 'Kids', avatar: '🐻', color: '#e8b708' },
  { id: 4, name: 'Family', avatar: '🐼', color: '#6d9eeb' },
];

/**
 * ProfilePage — Netflix-style "Who's watching?" profile selector.
 * On click, saves the profile to localStorage and navigates to /home.
 */
export default function ProfilePage() {
  const navigate = useNavigate();

  const handleSelect = (profile) => {
    saveProfile(profile);
    navigate('/home');
  };

  return (
    <div className="profile-page">
      <div className="profile-page__header">
        <span className="profile-page__logo">NETFLIX</span>
      </div>

      <div className="profile-page__center">
        <h1 className="profile-page__title">Who's watching?</h1>
        <div className="profile-page__grid">
          {PROFILES.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              onClick={handleSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
