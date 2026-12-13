import React from 'react';
import { BookOpen, Home, LogOut, User } from 'lucide-react';

export function PhilippineFlagSVG({ className = '' }) {
  return (
    <svg
      viewBox="0 0 90 60"
      className={className}
      aria-label="Watawat ng Pilipinas"
    >
      <rect width="90" height="30" y="0" fill="#0038A8" />
      <rect width="90" height="30" y="30" fill="#CE1126" />
      <polygon points="0,0 44,30 0,60" fill="#FFFFFF" />
      {/* Sun */}
      <circle cx="15" cy="30" r="6.2" fill="#FCD116" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
        <line
          key={deg}
          x1="15"
          y1="30"
          x2={15 + Math.cos((deg * Math.PI) / 180) * 11}
          y2={30 + Math.sin((deg * Math.PI) / 180) * 11}
          stroke="#FCD116"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      ))}
      {/* 3 Stars */}
      <circle cx="6.5" cy="9.5" r="2.2" fill="#FCD116" />
      <circle cx="6.5" cy="50.5" r="2.2" fill="#FCD116" />
      <circle cx="34" cy="30" r="2.2" fill="#FCD116" />
    </svg>
  );
}

export default function Header({
  student,
  selectedCharacter,
  currentView,
  onGoHome,
  onSignOut,
}) {
  return (
    <header className="top-header">
      <div className="top-header-inner">
        <button
          type="button"
          className="brand-btn"
          onClick={student ? onGoHome : undefined}
          title={student ? 'Bumalik sa Homepage' : 'DigiFilLit'}
        >
          <div className="brand-flag">
            <PhilippineFlagSVG />
          </div>
          <div className="brand-logo-badge">
            <BookOpen size={22} strokeWidth={2.5} />
          </div>
          <div>
            <div className="brand-title">
              Digi<span>Fil</span>Lit
            </div>
            <div className="brand-subtitle">
              Florante at Laura • Game-Based Learning
            </div>
          </div>
        </button>

        {student && (
          <div className="header-right">
            {currentView !== 'home' && (
              <button
                type="button"
                className="header-action-btn"
                onClick={onGoHome}
              >
                <Home size={15} />
                <span>Home</span>
              </button>
            )}

            <div className="student-pill">
              <div className="student-avatar">
                {selectedCharacter ? (
                  <img
                    src={selectedCharacter.image}
                    alt={selectedCharacter.name}
                  />
                ) : (
                  <User size={20} color="#0A1D4A" />
                )}
              </div>
              <div>
                <div className="student-pill-name">
                  {student.profile.fullName}
                </div>
                <div className="student-pill-meta">
                  {student.profile.gradeLevel} – {student.profile.section} •{' '}
                  {student.profile.subject}
                </div>
              </div>
            </div>

            <button
              type="button"
              className="header-action-btn"
              onClick={onSignOut}
              title="Magpalit ng Mag-aaral"
            >
              <LogOut size={15} />
              <span>Palit</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
