import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Feather,
  Lock,
  MessageSquarePlus,
  X,
} from 'lucide-react';
import { LESSONS } from '../data/lessons.js';
import { formatDateTimePH } from '../utils/storage.js';

export default function PanTitikAnPage({
  student,
  onSaveWordDefinition,
  onBackHome,
  onGoResulta,
}) {
  const [selectedLessonId, setSelectedLessonId] = useState(null);
  const [activeWord, setActiveWord] = useState(null);
  const [definitionInput, setDefinitionInput] = useState('');
  const [formError, setFormError] = useState('');

  const savedDefinitions = student.panTitikAnAnswers || {};
  const selectedLesson = LESSONS.find((l) => l.id === selectedLessonId);

  const openWordModal = (segment) => {
    setActiveWord(segment);
    setDefinitionInput(savedDefinitions[segment.id]?.definition || '');
    setFormError('');
  };

  const closeModal = () => {
    setActiveWord(null);
    setDefinitionInput('');
    setFormError('');
  };

  const handleSaveDefinition = (e) => {
    e.preventDefault();
    if (!activeWord || !selectedLesson) return;

    const cleaned = definitionInput.trim();
    if (!cleaned) {
      setFormError('Mag-type muna ng iyong kahulugan para sa salitang ito.');
      return;
    }

    onSaveWordDefinition({
      wordId: activeWord.id,
      lessonId: selectedLesson.id,
      lessonTitle: `${selectedLesson.label}: ${selectedLesson.title}`,
      word: activeWord.word,
      definition: cleaned,
      answeredAt: new Date().toISOString(),
    });
    closeModal();
  };

  // Lesson Selector
  if (!selectedLesson) {
    return (
      <div className="page-card">
        <div className="page-hero red">
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, opacity: 0.88, letterSpacing: '0.06em' }}>
              FLORANTE AT LAURA • MGA KABANATA
            </div>
            <h1>PAN-TITIK-AN</h1>
            <p>
              Basahin ang bawat kabanata at pindutin ang mga naka-highlight na
              salita upang ibigay ang sarili mong kahulugan.
            </p>
          </div>
          <button type="button" className="back-btn" onClick={onBackHome}>
            <ArrowLeft size={16} />
            <span>Bumalik sa Home</span>
          </button>
        </div>

        <div className="page-body">
          <div className="lesson-grid">
            {LESSONS.map((lesson) => {
              let progressText = 'Malapit nang idagdag';
              if (lesson.available) {
                const words = lesson.panTitikAn.segments.filter(
                  (seg) => seg.type === 'word'
                );
                const done = words.filter((w) => savedDefinitions[w.id]).length;
                progressText = `Nabigyang-kahulugan: ${done} / ${words.length} salita`;
              }

              return (
                <div
                  key={lesson.id}
                  className={`lesson-card ${
                    lesson.available ? 'available' : 'locked'
                  }`}
                  onClick={() =>
                    lesson.available && setSelectedLessonId(lesson.id)
                  }
                  role={lesson.available ? 'button' : undefined}
                  tabIndex={lesson.available ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (lesson.available && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      setSelectedLessonId(lesson.id);
                    }
                  }}
                >
                  <span
                    className="lesson-badge"
                    style={
                      lesson.available
                        ? { background: '#ffe4e8', color: '#ce1126' }
                        : undefined
                    }
                  >
                    {lesson.available ? (
                      <Feather size={13} />
                    ) : (
                      <Lock size={13} />
                    )}
                    {lesson.label}
                  </span>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.subtitle}</p>
                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: 10,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      color: lesson.available ? '#ce1126' : '#64748b',
                    }}
                  >
                    <span>{progressText}</span>
                    {lesson.available && <ArrowRight size={16} />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Story Reader View
  const wordSegments = selectedLesson.panTitikAn.segments.filter(
    (seg) => seg.type === 'word'
  );
  const answeredCount = wordSegments.filter((w) => savedDefinitions[w.id]).length;

  return (
    <div className="page-card">
      <div className="page-hero red">
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, opacity: 0.88, letterSpacing: '0.06em' }}>
            PAN-TITIK-AN • {selectedLesson.label.toUpperCase()}
          </div>
          <h1>{selectedLesson.panTitikAn.title}</h1>
          <p>{selectedLesson.panTitikAn.instruction}</p>
        </div>
        <button
          type="button"
          className="back-btn"
          onClick={() => setSelectedLessonId(null)}
        >
          <ArrowLeft size={16} />
          <span>Mga Aralin</span>
        </button>
      </div>

      <div className="page-body">
        <div className="story-paper">
          <h2 className="story-title">{selectedLesson.panTitikAn.title}</h2>
          <p className="story-paragraph">
            {selectedLesson.panTitikAn.segments.map((seg, index) => {
              if (seg.type === 'text') {
                return <React.Fragment key={index}>{seg.content}</React.Fragment>;
              }
              const saved = savedDefinitions[seg.id];
              return (
                <button
                  key={seg.id}
                  type="button"
                  className={`story-word-btn ${saved ? 'answered' : ''}`}
                  onClick={() => openWordModal(seg)}
                  title={
                    saved
                      ? `Iyong sagot: ${saved.definition}`
                      : 'Pindutin upang ibigay ang kahulugan'
                  }
                >
                  <span>{seg.word}</span>
                  {saved && <CheckCircle2 size={15} />}
                </button>
              );
            })}
          </p>

          <div className="word-progress-bar">
            <div>
              <div
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  color: 'var(--ink-muted)',
                  marginBottom: 8,
                }}
              >
                MGA NAKA-HIGHLIGHT NA SALITA ({answeredCount} /{' '}
                {wordSegments.length} NASAGUTAN):
              </div>
              <div className="word-status-chips">
                {wordSegments.map((w) => {
                  const saved = savedDefinitions[w.id];
                  return (
                    <button
                      key={w.id}
                      type="button"
                      className={`word-chip ${saved ? 'answered' : ''}`}
                      onClick={() => openWordModal(w)}
                    >
                      {saved ? (
                        <CheckCircle2 size={14} />
                      ) : (
                        <MessageSquarePlus size={14} color="#b45309" />
                      )}
                      <span>{w.word}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              className="btn btn-gold"
              onClick={onGoResulta}
            >
              <span>Tingnan sa Resulta</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive "Ibigay mo ang kahulugan ko" Modal */}
      {activeWord && (
        <div
          className="modal-backdrop"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="word-modal-title"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 id="word-modal-title">Ibigay mo ang kahulugan ko</h2>
              <button
                type="button"
                className="modal-close"
                onClick={closeModal}
                aria-label="Isara"
              >
                <X size={18} />
              </button>
            </div>

            <form className="modal-body" onSubmit={handleSaveDefinition}>
              <div className="modal-word-callout">
                <div className="modal-word-term">“{activeWord.word}”</div>
                <div className="modal-word-context">{activeWord.context}</div>
              </div>

              <div className="field-group">
                <label htmlFor="definitionInput">
                  Ano ang kahulugan ng salitang ito para sa iyo?
                </label>
                <textarea
                  id="definitionInput"
                  rows={4}
                  className="field-input"
                  placeholder="I-type dito ang iyong sariling kahulugan o paliwanag..."
                  value={definitionInput}
                  onChange={(e) => setDefinitionInput(e.target.value)}
                  autoFocus
                />
              </div>

              {savedDefinitions[activeWord.id] && (
                <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                  Huling naitala:{' '}
                  {formatDateTimePH(savedDefinitions[activeWord.id].answeredAt)}
                </div>
              )}

              {formError && <div className="form-error">{formError}</div>}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={closeModal}
                >
                  Kanselahin
                </button>
                <button type="submit" className="btn btn-red">
                  <CheckCircle2 size={17} />
                  <span>Isumite ang Kahulugan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
