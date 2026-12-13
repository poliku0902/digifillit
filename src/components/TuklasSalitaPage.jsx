import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lock,
  Shuffle,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { LESSONS } from '../data/lessons.js';
import { formatDateTimePH, normalizeAnswer } from '../utils/storage.js';

export default function TuklasSalitaPage({
  student,
  onRecordAnswer,
  onBackHome,
  onGoResulta,
}) {
  const [selectedLessonId, setSelectedLessonId] = useState(null);
  const [activeSetKey, setActiveSetKey] = useState('set1');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [typedValue, setTypedValue] = useState('');
  const [inputWarning, setInputWarning] = useState('');

  const answersMap = student.tuklasSalitaAnswers || {};
  const selectedLesson = LESSONS.find((l) => l.id === selectedLessonId);

  const openLesson = (lesson) => {
    if (!lesson.available) return;
    setSelectedLessonId(lesson.id);
    setActiveSetKey('set1');
    const firstUnanswered = lesson.tuklasSalita.set1.items.findIndex(
      (item) => !answersMap[item.id]
    );
    setCurrentIndex(firstUnanswered === -1 ? 0 : firstUnanswered);
    setTypedValue('');
    setInputWarning('');
  };

  const switchSet = (setKey) => {
    if (!selectedLesson) return;
    setActiveSetKey(setKey);
    const items = selectedLesson.tuklasSalita[setKey].items;
    const firstUnanswered = items.findIndex((item) => !answersMap[item.id]);
    setCurrentIndex(firstUnanswered === -1 ? 0 : firstUnanswered);
    setTypedValue('');
    setInputWarning('');
  };

  const activeSet = selectedLesson
    ? selectedLesson.tuklasSalita[activeSetKey]
    : null;
  const activeItems = activeSet ? activeSet.items : [];
  const currentItem = activeItems[currentIndex] || null;
  const existingRecord = currentItem ? answersMap[currentItem.id] : null;

  const setStats = useMemo(() => {
    if (!selectedLesson) return null;
    const calc = (items) => {
      const answered = items.filter((it) => Boolean(answersMap[it.id]));
      const correct = answered.filter((it) => answersMap[it.id].isCorrect);
      return {
        total: items.length,
        answered: answered.length,
        correct: correct.length,
        completed: answered.length === items.length,
      };
    };
    return {
      set1: calc(selectedLesson.tuklasSalita.set1.items),
      set2: calc(selectedLesson.tuklasSalita.set2.items),
    };
  }, [selectedLesson, answersMap]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentItem || existingRecord) return;

    const cleaned = typedValue.trim();
    if (!cleaned) {
      setInputWarning('Pakitype muna ang iyong sagot bago isumite.');
      return;
    }

    setInputWarning('');
    const isCorrect =
      normalizeAnswer(cleaned) === normalizeAnswer(currentItem.answer);

    onRecordAnswer({
      itemId: currentItem.id,
      lessonId: selectedLesson.id,
      lessonTitle: `${selectedLesson.label}: ${selectedLesson.title}`,
      setKey: activeSetKey,
      setTitle: activeSet.title,
      promptLabel:
        activeSetKey === 'set1'
          ? currentItem.highlight
          : `${currentItem.scrambled} (${currentItem.clue})`,
      studentAnswer: cleaned,
      isCorrect,
      answeredAt: new Date().toISOString(),
    });
    setTypedValue('');
  };

  const goToNextUnansweredOrNext = () => {
    setInputWarning('');
    setTypedValue('');
    const nextUnanswered = activeItems.findIndex(
      (item, idx) => idx > currentIndex && !answersMap[item.id]
    );
    if (nextUnanswered !== -1) {
      setCurrentIndex(nextUnanswered);
      return;
    }
    const anyUnanswered = activeItems.findIndex((item) => !answersMap[item.id]);
    if (anyUnanswered !== -1) {
      setCurrentIndex(anyUnanswered);
      return;
    }
    if (currentIndex < activeItems.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  // STEP 1: Lesson Selector (Aralin 1, Aralin 2, Aralin 3)
  if (!selectedLesson) {
    return (
      <div className="page-card">
        <div className="page-hero blue">
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, opacity: 0.85, letterSpacing: '0.06em' }}>
              PAGPAPALAWAK NG BOKABULARYO
            </div>
            <h1>TUKLAS-SALITA</h1>
            <p>
              Pumili ng aralin upang simulan ang dalawang set ng gawaing pangbokabularyo.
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
                const allItems = [
                  ...lesson.tuklasSalita.set1.items,
                  ...lesson.tuklasSalita.set2.items,
                ];
                const done = allItems.filter((it) => answersMap[it.id]).length;
                const score = allItems.filter(
                  (it) => answersMap[it.id]?.isCorrect
                ).length;
                progressText =
                  done > 0
                    ? `Nasagutan: ${done}/${allItems.length} • Iskor: ${score}/${allItems.length}`
                    : `2 Set ng Gawain • ${allItems.length} Tanong`;
              }

              return (
                <div
                  key={lesson.id}
                  className={`lesson-card ${
                    lesson.available ? 'available' : 'locked'
                  }`}
                  onClick={() => openLesson(lesson)}
                  role={lesson.available ? 'button' : undefined}
                  tabIndex={lesson.available ? 0 : undefined}
                  onKeyDown={(e) => {
                    if (lesson.available && (e.key === 'Enter' || e.key === ' ')) {
                      e.preventDefault();
                      openLesson(lesson);
                    }
                  }}
                >
                  <span className="lesson-badge">
                    {lesson.available ? (
                      <BookOpen size={13} />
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
                      color: lesson.available ? 'var(--ph-blue)' : '#64748b',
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

  // STEP 2: Active Lesson with Set 1 & Set 2
  const currentSetStats = setStats[activeSetKey];
  const allAnsweredInSet = currentSetStats.completed;
  const hasRemainingUnanswered = activeItems.some((it) => !answersMap[it.id]);

  return (
    <div className="page-card">
      <div className="page-hero blue">
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 800, opacity: 0.85, letterSpacing: '0.06em' }}>
            TUKLAS-SALITA • {selectedLesson.label.toUpperCase()}
          </div>
          <h1>
            {selectedLesson.label.toUpperCase()}:{' '}
            {selectedLesson.title.toUpperCase()}
          </h1>
          <p>
            Isang beses lamang maaaring sagutan ang bawat tanong. Itinatala agad
            ang iyong sagot sa Resulta.
          </p>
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
        {/* Set Switcher */}
        <div className="set-switcher">
          <button
            type="button"
            className={`set-tab ${activeSetKey === 'set1' ? 'active' : ''}`}
            onClick={() => switchSet('set1')}
          >
            <div className="set-tab-badge">
              <Sparkles size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              {selectedLesson.tuklasSalita.set1.badge}
            </div>
            <div className="set-tab-title">
              {selectedLesson.tuklasSalita.set1.title}
            </div>
            <div className="set-tab-progress">
              Nasagutan: {setStats.set1.answered}/{setStats.set1.total} • Iskor:{' '}
              {setStats.set1.correct}/{setStats.set1.total}
            </div>
          </button>

          <button
            type="button"
            className={`set-tab ${activeSetKey === 'set2' ? 'active' : ''}`}
            onClick={() => switchSet('set2')}
          >
            <div className="set-tab-badge">
              <Shuffle size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              {selectedLesson.tuklasSalita.set2.badge}
            </div>
            <div className="set-tab-title">
              {selectedLesson.tuklasSalita.set2.title}
            </div>
            <div className="set-tab-progress">
              Nasagutan: {setStats.set2.answered}/{setStats.set2.total} • Iskor:{' '}
              {setStats.set2.correct}/{setStats.set2.total}
            </div>
          </button>
        </div>

        {/* Set Completion Banner */}
        {allAnsweredInSet && (
          <div
            style={{
              background: 'linear-gradient(90deg, #eff6ff 0%, #fef9c3 100%)',
              border: '2px solid #93c5fd',
              borderRadius: 16,
              padding: '16px 20px',
              marginBottom: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Trophy size={28} color="#b45309" />
              <div>
                <strong style={{ fontSize: '1.02rem' }}>
                  Tapos mo nang sagutan ang {activeSet.title}!
                </strong>
                <div style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                  Kabuuang Iskor sa Set na ito:{' '}
                  <strong>
                    {currentSetStats.correct} / {currentSetStats.total}
                  </strong>
                  . Hindi na maaaring ulitin ang mga nasagutang tanong.
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {activeSetKey === 'set1' && !setStats.set2.completed && (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => switchSet('set2')}
                >
                  <span>Pumunta sa Set 2</span>
                  <ArrowRight size={16} />
                </button>
              )}
              <button
                type="button"
                className="btn btn-gold"
                onClick={onGoResulta}
              >
                <span>Tingnan ang Resulta</span>
              </button>
            </div>
          </div>
        )}

        {/* Active Question Card */}
        {currentItem && (
          <div className="question-box">
            <div className="question-meta">
              <div className="question-nav-dots">
                {activeItems.map((it, idx) => {
                  const rec = answersMap[it.id];
                  let cls = 'q-dot';
                  if (idx === currentIndex) cls += ' current';
                  if (rec) cls += rec.isCorrect ? ' correct' : ' wrong';
                  return (
                    <button
                      key={it.id}
                      type="button"
                      className={cls}
                      onClick={() => {
                        setCurrentIndex(idx);
                        setTypedValue('');
                        setInputWarning('');
                      }}
                      title={`Bilang ${idx + 1}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <span className="item-counter">
                Bilang {currentIndex + 1} / {activeItems.length}
              </span>
            </div>

            <div className="instruction-banner">{activeSet.instruction}</div>

            {/* SET 1: Word Bank + Sentence */}
            {activeSetKey === 'set1' && (
              <>
                <div className="word-bank-box">
                  <div className="word-bank-label">
                    Word Bank (Mga Pagpipilian — I-type ang tamang salita sa ibaba)
                  </div>
                  <div className="word-bank-pills">
                    {currentItem.choices.map((choice) => (
                      <span key={choice} className="word-bank-pill">
                        {choice}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="sentence-prompt">
                  <strong>{currentIndex + 1}. </strong>
                  {currentItem.before}
                  <span className="target-word">{currentItem.highlight}</span>
                  {currentItem.after}
                </div>
              </>
            )}

            {/* SET 2: Scrambled Letters + Clue */}
            {activeSetKey === 'set2' && (
              <div className="scramble-stage">
                <div
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    color: '#92400e',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginBottom: 12,
                  }}
                >
                  Ayusin ang Ginulong Salita
                </div>
                <div className="scramble-tiles">
                  {currentItem.scrambled.split(' ').map((letter, i) => (
                    <div key={`${letter}-${i}`} className="scramble-tile">
                      {letter}
                    </div>
                  ))}
                </div>
                <p className="scramble-clue">
                  <strong>Pahiwatig:</strong> {currentItem.clue}
                </p>
              </div>
            )}

            {/* Answer Typing Form */}
            <form onSubmit={handleSubmit}>
              <div className="answer-form-row">
                <input
                  type="text"
                  className="answer-input"
                  placeholder={
                    activeSetKey === 'set1'
                      ? 'I-type dito ang napiling sagot mula sa Word Bank...'
                      : 'I-type dito ang inayos na salita...'
                  }
                  value={existingRecord ? existingRecord.studentAnswer : typedValue}
                  onChange={(e) => setTypedValue(e.target.value)}
                  disabled={Boolean(existingRecord)}
                  autoComplete="off"
                />

                {!existingRecord && (
                  <button type="submit" className="btn btn-primary">
                    <CheckCircle2 size={18} />
                    <span>Suriin ang Sagot</span>
                  </button>
                )}
              </div>
            </form>

            {inputWarning && (
              <div className="form-error" style={{ marginTop: 12 }}>
                {inputWarning}
              </div>
            )}

            {/* Locked Feedback Banner (NEVER reveals correct answer when wrong) */}
            {existingRecord && (
              <>
                <div
                  className={`feedback-banner ${
                    existingRecord.isCorrect ? 'correct' : 'wrong'
                  }`}
                >
                  {existingRecord.isCorrect ? (
                    <>
                      <CheckCircle2 size={22} />
                      <span>TAMA! Mahusay ang iyong kasagutan.</span>
                    </>
                  ) : (
                    <>
                      <XCircle size={22} />
                      <span>HINDI PA TAMA ANG IYONG KASAGUTAN</span>
                    </>
                  )}
                </div>

                <div
                  style={{
                    marginTop: 14,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 12,
                  }}
                >
                  <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                    Naitala noong: {formatDateTimePH(existingRecord.answeredAt)} •
                    Naka-lock na ang tanong na ito
                  </span>

                  {hasRemainingUnanswered && (
                    <button
                      type="button"
                      className="btn btn-success"
                      onClick={goToNextUnansweredOrNext}
                    >
                      <span>Susunod na Tanong</span>
                      <ArrowRight size={17} />
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
