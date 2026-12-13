import React, { useState } from 'react';
import { ArrowRight, Sparkles, UserCheck } from 'lucide-react';

export default function SignInScreen({ existingStudents, onSignIn, onSelectExisting }) {
  const [fullName, setFullName] = useState('');
  const [gradeLevel, setGradeLevel] = useState('Baitang 8');
  const [section, setSection] = useState('');
  const [age, setAge] = useState('');
  const [subject, setSubject] = useState('Filipino');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !section.trim() || !gradeLevel.trim() || !age.trim() || !subject.trim()) {
      setError('Pakipunan ang lahat ng kinakailangang impormasyon bago magsimula.');
      return;
    }
    const numericAge = Number(age);
    if (Number.isNaN(numericAge) || numericAge < 5 || numericAge > 99) {
      setError('Maglagay ng wastong edad (hal. 13 o 14).');
      return;
    }
    setError('');
    onSignIn({
      fullName: fullName.trim(),
      gradeLevel: gradeLevel.trim(),
      section: section.trim(),
      age: String(numericAge),
      subject: subject.trim(),
    });
  };

  return (
    <div className="signin-wrap">
      <div className="signin-card">
        <div className="signin-banner">
          <div className="signin-banner-badge">
            <Sparkles size={13} />
            <span>Maligayang Pagdating sa DigiFilLit</span>
          </div>
          <h1>Mag-sign In Bilang Mag-aaral</h1>
          <p>
            Ilagay ang iyong impormasyon upang maitala ang iyong napiling
            karakter, mga gawain sa Tuklas-Salita, Pan-titik-an, at Resulta.
          </p>
        </div>

        <form className="signin-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="fullName">Buong Pangalan (Full Name)</label>
            <input
              id="fullName"
              type="text"
              className="field-input"
              placeholder="Hal. Juan Dela Cruz"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-grid-2">
            <div className="field-group">
              <label htmlFor="gradeLevel">Baitang (Grade Level)</label>
              <select
                id="gradeLevel"
                className="field-input"
                value={gradeLevel}
                onChange={(e) => setGradeLevel(e.target.value)}
              >
                <option value="Baitang 7">Baitang 7</option>
                <option value="Baitang 8">Baitang 8</option>
                <option value="Baitang 9">Baitang 9</option>
                <option value="Baitang 10">Baitang 10</option>
                <option value="Baitang 11">Baitang 11</option>
                <option value="Baitang 12">Baitang 12</option>
              </select>
            </div>

            <div className="field-group">
              <label htmlFor="section">Seksyon (Section)</label>
              <input
                id="section"
                type="text"
                className="field-input"
                placeholder="Hal. Aguinaldo / Sampaguita"
                value={section}
                onChange={(e) => setSection(e.target.value)}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field-group">
              <label htmlFor="age">Edad (Age)</label>
              <input
                id="age"
                type="number"
                min="5"
                max="99"
                className="field-input"
                placeholder="Hal. 14"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="subject">Asignatura (Subject)</label>
              <input
                id="subject"
                type="text"
                className="field-input"
                placeholder="Hal. Filipino"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>
          </div>

          {error && <div className="form-error">{error}</div>}

          <button type="submit" className="btn btn-primary">
            <span>Magsimula sa DigiFilLit</span>
            <ArrowRight size={18} />
          </button>

          {existingStudents.length > 0 && (
            <div className="saved-profiles-box">
              <div className="saved-profiles-title">
                O magpatuloy sa nakatalang mag-aaral sa device na ito:
              </div>
              <div className="saved-profile-list">
                {existingStudents.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="saved-profile-chip"
                    onClick={() => onSelectExisting(s.id)}
                  >
                    <UserCheck size={15} color="#0038A8" />
                    <span>
                      {s.profile.fullName} ({s.profile.gradeLevel} -{' '}
                      {s.profile.section})
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
