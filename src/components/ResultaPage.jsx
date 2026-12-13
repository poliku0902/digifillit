import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  Download,
  Feather,
  Printer,
  XCircle,
} from 'lucide-react';
import { CHARACTERS } from '../data/characters.js';
import { LOCATIONS } from '../data/locations.js';
import { formatDateTimePH, formatShortDatePH } from '../utils/storage.js';

export default function ResultaPage({ student, onBackHome }) {
  const tuklasList = Object.values(student.tuklasSalitaAnswers || {}).sort(
    (a, b) => new Date(a.answeredAt) - new Date(b.answeredAt)
  );
  const pantitikanList = Object.values(student.panTitikAnAnswers || {}).sort(
    (a, b) => new Date(a.answeredAt) - new Date(b.answeredAt)
  );

  const totalTuklas = tuklasList.length;
  const totalCorrect = tuklasList.filter((item) => item.isCorrect).length;
  const totalWrong = totalTuklas - totalCorrect;

  const allDates = [
    ...tuklasList.map((t) => t.answeredAt),
    ...pantitikanList.map((p) => p.answeredAt),
  ]
    .filter(Boolean)
    .sort((a, b) => new Date(b) - new Date(a));
  const latestActivityDate = allDates[0] || student.signedInAt;

  const selectedChar = CHARACTERS.find((c) => c.id === student.characterId);
  const selectedLoc = LOCATIONS.find((l) => l.id === student.locationId);

  const handleDownloadCSV = () => {
    const escapeCSV = (val) => {
      const str = String(val ?? '');
      return `"${str.replace(/"/g, '""')}"`;
    };

    const rows = [
      ['DIGIFILLIT - ULAT NG RESULTA NG MAG-AARAL'],
      ['Buong Pangalan', student.profile.fullName],
      ['Baitang', student.profile.gradeLevel],
      ['Seksyon', student.profile.section],
      ['Edad', student.profile.age],
      ['Asignatura', student.profile.subject],
      ['Napiling Karakter', selectedChar ? selectedChar.name : 'Wala pa'],
      ['Napiling Lugar', selectedLoc ? selectedLoc.name : 'Wala pa'],
      ['Kabuuang Iskor (Tuklas-Salita)', `${totalCorrect} / ${totalTuklas}`],
      ['Bilang ng Tama', totalCorrect],
      ['Bilang ng Mali', totalWrong],
      ['Bilang ng Salitang Binigyang-Kahulugan (Pan-titik-an)', pantitikanList.length],
      [],
      ['=== TUKLAS-SALITA ==='],
      ['Aralin', 'Gawain', 'Salita / Pahiwatig', 'Sagot ng Mag-aaral', 'Marka', 'Petsa at Oras'],
      ...tuklasList.map((item) => [
        item.lessonTitle,
        item.setTitle,
        item.promptLabel,
        item.studentAnswer,
        item.isCorrect ? 'TAMA' : 'MALI',
        formatDateTimePH(item.answeredAt),
      ]),
      [],
      ['=== PAN-TITIK-AN (KAHULUGAN NG MGA SALITA) ==='],
      ['Aralin', 'Salita', 'Kahulugan ng Mag-aaral', 'Petsa at Oras'],
      ...pantitikanList.map((item) => [
        item.lessonTitle,
        item.word,
        item.definition,
        formatDateTimePH(item.answeredAt),
      ]),
    ];

    const csvContent =
      '\uFEFF' + rows.map((r) => r.map(escapeCSV).join(',')).join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeName = student.profile.fullName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    a.href = url;
    a.download = `DigiFilLit-Resulta-${safeName}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="page-card">
      <div className="page-hero gold">
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, opacity: 0.9, letterSpacing: '0.06em' }}>
            ULAT NG MGA SAGOT AT ISKOR
          </div>
          <h1>RESULTA NG MAG-AARAL</h1>
          <p>
            Dito nakatala ang mga tama at maling sagot sa Tuklas-Salita, mga
            kahulugan sa Pan-titik-an, at petsa kung kailan ito sinagutan.
          </p>
        </div>

        <div className="no-print" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="back-btn"
            onClick={() => window.print()}
          >
            <Printer size={15} />
            <span>I-print</span>
          </button>
          <button
            type="button"
            className="back-btn"
            onClick={handleDownloadCSV}
          >
            <Download size={15} />
            <span>I-download CSV</span>
          </button>
          <button type="button" className="back-btn" onClick={onBackHome}>
            <ArrowLeft size={15} />
            <span>Home</span>
          </button>
        </div>
      </div>

      <div className="page-body">
        {/* Student Information Card */}
        <div className="student-summary-box">
          <div>
            <div className="summary-field-label">Buong Pangalan</div>
            <div className="summary-field-val">{student.profile.fullName}</div>
          </div>
          <div>
            <div className="summary-field-label">Baitang at Seksyon</div>
            <div className="summary-field-val">
              {student.profile.gradeLevel} – {student.profile.section}
            </div>
          </div>
          <div>
            <div className="summary-field-label">Edad</div>
            <div className="summary-field-val">{student.profile.age} taong gulang</div>
          </div>
          <div>
            <div className="summary-field-label">Asignatura</div>
            <div className="summary-field-val">{student.profile.subject}</div>
          </div>
          <div>
            <div className="summary-field-label">Karakter / Lugar</div>
            <div className="summary-field-val">
              {selectedChar ? selectedChar.name : 'Wala pa'} •{' '}
              {selectedLoc ? selectedLoc.shortName : 'Wala pa'}
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-label">Iskor sa Tuklas-Salita</div>
            <div className="kpi-value">
              {totalCorrect} / {totalTuklas}
            </div>
            <div className="kpi-sub">
              {totalTuklas > 0
                ? `${Math.round((totalCorrect / totalTuklas) * 100)}% na tamang sagot`
                : 'Wala pang nasasagutan'}
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label">Tama vs. Mali</div>
            <div className="kpi-value" style={{ fontSize: '1.5rem' }}>
              <span style={{ color: '#15803d' }}>{totalCorrect} Tama</span> ·{' '}
              <span style={{ color: '#b91c1c' }}>{totalWrong} Mali</span>
            </div>
            <div className="kpi-sub">Kabuuang bilang na nasagutan: {totalTuklas}</div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label">Pan-titik-an (Salita)</div>
            <div className="kpi-value">{pantitikanList.length}</div>
            <div className="kpi-sub">Nabigyang-kahulugang salita</div>
          </div>

          <div className="kpi-card">
            <div className="kpi-label">Petsa ng Huling Gawain</div>
            <div className="kpi-value" style={{ fontSize: '1.15rem', marginTop: 8 }}>
              <Calendar size={16} style={{ verticalAlign: '-2px', marginRight: 6 }} />
              {formatShortDatePH(latestActivityDate)}
            </div>
            <div className="kpi-sub">{formatDateTimePH(latestActivityDate)}</div>
          </div>
        </div>

        {/* Tuklas-Salita Results Table */}
        <section className="result-section">
          <h2 className="result-section-title">
            <BookOpen size={20} color="#0038A8" />
            <span>Mga Sagot sa TUKLAS-SALITA</span>
          </h2>

          {tuklasList.length === 0 ? (
            <div className="empty-state">
              Wala pang nasasagutang gawain sa Tuklas-Salita. Pumunta sa
              Tuklas-Salita upang magsimula.
            </div>
          ) : (
            <div className="result-table-wrap">
              <table className="result-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Aralin at Gawain</th>
                    <th>Salita / Tanong</th>
                    <th>Sagot ng Mag-aaral</th>
                    <th>Resulta</th>
                    <th>Petsa at Oras</th>
                  </tr>
                </thead>
                <tbody>
                  {tuklasList.map((item, idx) => (
                    <tr key={item.itemId}>
                      <td>{idx + 1}</td>
                      <td>
                        <strong>{item.lessonTitle}</strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                          {item.setTitle}
                        </div>
                      </td>
                      <td>{item.promptLabel}</td>
                      <td>
                        <strong>{item.studentAnswer}</strong>
                      </td>
                      <td>
                        {item.isCorrect ? (
                          <span className="badge-pill tama">
                            <CheckCircle2 size={13} />
                            TAMA
                          </span>
                        ) : (
                          <span className="badge-pill mali">
                            <XCircle size={13} />
                            MALI
                          </span>
                        )}
                      </td>
                      <td style={{ whiteSpace: 'nowrap', fontSize: '0.82rem' }}>
                        {formatDateTimePH(item.answeredAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Pan-titik-an Word Definitions Table */}
        <section className="result-section">
          <h2 className="result-section-title">
            <Feather size={20} color="#CE1126" />
            <span>Mga Kahulugang Ibinigay sa PAN-TITIK-AN</span>
          </h2>

          {pantitikanList.length === 0 ? (
            <div className="empty-state">
              Wala pang naibibigay na kahulugan sa Pan-titik-an. Pindutin ang
              mga naka-highlight na salita sa kuwento upang magtala ng sagot.
            </div>
          ) : (
            <div className="result-table-wrap">
              <table className="result-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Aralin</th>
                    <th>Salita</th>
                    <th>Kahulugan ng Mag-aaral</th>
                    <th>Status</th>
                    <th>Petsa at Oras</th>
                  </tr>
                </thead>
                <tbody>
                  {pantitikanList.map((item, idx) => (
                    <tr key={item.wordId}>
                      <td>{idx + 1}</td>
                      <td>{item.lessonTitle}</td>
                      <td>
                        <strong style={{ color: '#0b2460' }}>{item.word}</strong>
                      </td>
                      <td style={{ maxWidth: 380, lineHeight: 1.5 }}>
                        {item.definition}
                      </td>
                      <td>
                        <span className="badge-pill recorded">Naitala</span>
                      </td>
                      <td style={{ whiteSpace: 'nowrap', fontSize: '0.82rem' }}>
                        {formatDateTimePH(item.answeredAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
