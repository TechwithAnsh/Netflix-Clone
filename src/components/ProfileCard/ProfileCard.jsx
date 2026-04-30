import './ProfileCard.css';

/**
 * ProfileCard — clickable user profile avatar for the profile selection page.
 */
export default function ProfileCard({ profile, onClick }) {
  return (
    <div
      className="profile-card"
      onClick={() => onClick && onClick(profile)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick && onClick(profile)}
    >
      <div
        className="profile-card__avatar"
        style={{ borderColor: profile.color || '#e50914' }}
      >
        <span className="profile-card__emoji">{profile.avatar}</span>
      </div>
      <p className="profile-card__name">{profile.name}</p>
    </div>
  );
}
