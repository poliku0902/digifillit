import React from 'react';
import {
  BookOpen,
  ChevronRight,
  Feather,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { CHARACTERS } from '../data/characters.js';
import { LOCATIONS } from '../data/locations.js';

function PhilippineSunSVG() {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <svg viewBox="0 0 120 120" className="flag-sun-svg" aria-hidden="true">
      {rays.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 60 60)`}>
          <polygon points="60,8 65,30 60,34 55,30" fill="#FCD116" />
          <polygon points="53,16 56,31 52,32 50,22" fill="#F4C000" />
          <polygon points="67,16 70,22 68,32 64,31" fill="#F4C000" />
        </g>
      ))}
      <circle cx="60" cy="60" r="21" fill="#FCD116" stroke="#E5AA00" strokeWidth="2" />
    </svg>
  );
}

function FivePointStar({ size = 22, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  );
}

export default function HomePage({
  student,
  selectedCharacter,
  selectedLocation,
  onSelectCharacter,
  onSelectLocation,
  onNavigate,
}) {
  const hasCharacter = Boolean(selectedCharacter);

  return (
    <div>
      {/* Welcome & Selection Status Strip */}
      <div className="home-welcome-bar">
        <div>
          <strong style={{ fontSize: '1.02rem' }}>
            Kumusta, {student.profile.fullName}!
          </strong>{' '}
          <span style={{ color: 'var(--ink-muted)', fontSize: '0.9rem' }}>
            {hasCharacter
              ? selectedLocation
                ? 'Handa ka na para sa iyong paglalakbay sa Florante at Laura.'
                : 'Pumili ngayon ng lugar upang mabago ang iyong kapaligiran.'
              : 'Magsimula sa pagpili ng iyong karakter sa kanan upang lumabas ang Pumili ng Lugar.'}
          </span>
        </div>

        <div className="home-status-pills">
          {selectedCharacter ? (
            <span className="status-chip">
              <Sparkles size={14} />
              Karakter: {selectedCharacter.name}
            </span>
          ) : (
            <span className="status-chip hint">
              1. Pumili muna ng Karakter
            </span>
          )}

          {hasCharacter &&
            (selectedLocation ? (
              <span className="status-chip location">
                <MapPin size={14} />
                Lugar: {selectedLocation.name}
              </span>
            ) : (
              <span className="status-chip hint">
                2. Pumili ng Lugar
              </span>
            ))}
        </div>
      </div>

      {/* Main Layout: Flag Menu + (Location when character chosen) + Character */}
      <div className={`home-grid ${hasCharacter ? 'with-location' : ''}`}>
        {/* Left: Philippine Flag Interactive Board + Character/Location Spotlight */}
        <div className="flag-board-wrap">
          <div className="flag-board" role="navigation" aria-label="Pangunahing Menu">
            {/* Top Blue Section: TUKLAS-SALITA */}
            <button
              type="button"
              className="flag-stripe blue"
              onClick={() => onNavigate('tuklas-salita')}
            >
              <div className="flag-stripe-content">
                <div className="flag-stripe-icon">
                  <BookOpen size={34} strokeWidth={2.3} />
                </div>
                <div>
                  <div className="flag-stripe-title">TUKLAS-SALITA</div>
                  <div className="flag-stripe-sub">
                    Pagpapalawak ng bokabularyo sa pamamagitan ng mga larong
                    pangwika
                  </div>
                  <div className="flag-stripe-cta">
                    <span>Buksan ang mga Aralin</span>
                    <ChevronRight size={15} />
                  </div>
                </div>
              </div>
            </button>

            {/* Bottom Red Section: PAN-TITIK-AN */}
            <button
              type="button"
              className="flag-stripe red"
              onClick={() => onNavigate('pan-titik-an')}
            >
              <div className="flag-stripe-content">
                <div className="flag-stripe-icon">
                  <Feather size={34} strokeWidth={2.3} />
                </div>
                <div>
                  <div className="flag-stripe-title">PAN-TITIK-AN</div>
                  <div className="flag-stripe-sub">
                    Mga kabanata at buod ng Florante at Laura na may
                    interaktibong salita
                  </div>
                  <div className="flag-stripe-cta">
                    <span>Magbasa ng Kabanata</span>
                    <ChevronRight size={15} />
                  </div>
                </div>
              </div>
            </button>

            {/* White Equilateral Triangle: RESULTA */}
            <button
              type="button"
              className="flag-triangle-btn"
              onClick={() => onNavigate('resulta')}
              aria-label="Tingnan ang Resulta"
            >
              <div className="flag-triangle-surface">
                <FivePointStar size={20} className="flag-star star-top" />
                <FivePointStar size={20} className="flag-star star-bottom" />
                <FivePointStar size={18} className="flag-star star-right" />
                <PhilippineSunSVG />
                <span className="flag-resulta-pill">
                  <span>RESULTA</span>
                  <ChevronRight size={17} />
                </span>
              </div>
            </button>
          </div>

          {/* Selected Character & Location Info Cards */}
          {(selectedCharacter || selectedLocation) && (
            <div className="spotlight-row">
              {selectedCharacter && (
                <div className="spotlight-card">
                  <div className="char-spotlight">
                    <img
                      src={selectedCharacter.image}
                      alt={selectedCharacter.name}
                      className="char-spotlight-img"
                    />
                    <div>
                      <span className="spotlight-tag">Napiling Karakter</span>
                      <h3 className="spotlight-title">
                        {selectedCharacter.name}
                      </h3>
                      <div
                        style={{
                          fontSize: '0.8rem',
                          fontWeight: 700,
                          color: selectedCharacter.accent,
                          marginBottom: 6,
                        }}
                      >
                        {selectedCharacter.role}
                      </div>
                      <p className="spotlight-desc">
                        {selectedCharacter.description}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {selectedLocation && (
                <div className="spotlight-card">
                  <span className="spotlight-tag loc">
                    Napiling Lugar • Aktibong Background
                  </span>
                  <h3 className="spotlight-title">{selectedLocation.name}</h3>
                  <p className="spotlight-desc">{selectedLocation.summary}</p>
                  <ul className="location-details-list">
                    {selectedLocation.details.map((item) => (
                      <li key={item.title}>
                        <strong>{item.title}:</strong> {item.text}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Middle Column: PUMILI NG LUGAR — ONLY visible after a character is chosen */}
        {hasCharacter && (
          <aside className="selector-panel" aria-label="Pumili ng Lugar">
            <div className="selector-panel-header location-header">
              <div className="selector-panel-icon">
                <MapPin size={20} />
              </div>
              <div>
                <div className="selector-panel-title">Pumili ng Lugar</div>
                <div className="selector-panel-sub">
                  Papalitan nito ang background
                </div>
              </div>
            </div>

            <div className="selector-list">
              {LOCATIONS.map((loc) => {
                const isSelected = selectedLocation?.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    className={`selector-item location-item ${
                      isSelected ? 'active' : ''
                    }`}
                    onClick={() => onSelectLocation(loc.id)}
                  >
                    <div className="loc-thumb">
                      <img src={loc.image} alt={loc.name} />
                    </div>
                    <div>
                      <div className="selector-item-name">{loc.shortName}</div>
                      <div className="selector-item-role">{loc.name}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        {/* Right Column: PUMILI NG KARAKTER */}
        <aside className="selector-panel" aria-label="Pumili ng Karakter">
          <div className="selector-panel-header">
            <div className="selector-panel-icon">
              <Users size={20} />
            </div>
            <div>
              <div className="selector-panel-title">Pumili ng Karakter</div>
              <div className="selector-panel-sub">
                Mga tauhan sa Florante at Laura
              </div>
            </div>
          </div>

          <div className="selector-list">
            {CHARACTERS.map((char) => {
              const isSelected = selectedCharacter?.id === char.id;
              return (
                <button
                  key={char.id}
                  type="button"
                  className={`selector-item ${isSelected ? 'active' : ''}`}
                  onClick={() => onSelectCharacter(char.id)}
                >
                  <div className="char-thumb">
                    <img src={char.image} alt={char.name} />
                  </div>
                  <div>
                    <div className="selector-item-name">{char.name}</div>
                    <div className="selector-item-role">{char.role}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
