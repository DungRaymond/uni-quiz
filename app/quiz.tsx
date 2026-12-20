'use client';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import type { Attempt, OptionKey } from '../lib/types';
import RichText from './rich-text';
import Home, { type QuestionMode } from './home';
import { formatFieldAnswer, matchFieldAnswer } from '../lib/question-fields.mjs';
import { readCache, readSeenIds, refreshCache, sampleUnseenQuestions, type CachedBank } from '../lib/question-cache.mjs';
import { DEFAULT_SUBJECT, SUBJECTS, getSubject, getSubjectChapters, isValidChapterForSubject, isValidSubject, type SubjectId } from '../lib/subjects.mjs';
import { finishTime, formatTime, remainingSeconds } from '../lib/quiz-time.mjs';
import { gradeMockAttempt, type MockExamResult } from '../lib/mock-exam.mjs';

type TimedExamResult = MockExamResult & {
  elapsedSeconds: number;
  timedOut: boolean;
  durationMinutes: 20 | 30;
  strictExam: boolean;
};

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() { return map.size; },
    clear() { map.clear(); },
    key(index: number) { return [...map.keys()][index] ?? null; },
    removeItem(key: string) { map.delete(key); },
    getItem(key: string) { return map.get(key) ?? null; },
    setItem(key: string, value: string) { map.set(key, value); },
  };
}

function countValidSeen(bank: CachedBank | undefined, storage: Storage, subject: SubjectId): number {
  if (!bank) return 0;
  const ids = new Set(bank.questions.map((question) => question.id));
  let total = 0;
  for (const id of readSeenIds(storage, subject)) {
    if (ids.has(id)) total++;
  }
  return total;
}

export default function Quiz() {
  const [subject, setSubject] = useState<SubjectId>(DEFAULT_SUBJECT);
  const [chapter, setChapter] = useState<string>('all');
  const [questionMode, setQuestionMode] = useState<QuestionMode>('all');
  const [banks, setBanks] = useState<Partial<Record<SubjectId, CachedBank>>>({});
  const [seenCounts, setSeenCounts] = useState<Partial<Record<SubjectId, number>>>({});
  const [errors, setErrors] = useState<Partial<Record<SubjectId, string>>>({});
  const [screen, setScreen] = useState<'home' | 'exam' | 'result'>('home');
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [picks, setPicks] = useState<Record<string, OptionKey[]>>({});
  const [formValues, setFormValues] = useState<Record<string, Record<string, string>>>({});
  const [formResults, setFormResults] = useState<Record<string, { tries: number; correct: boolean }>>({});
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState('');

  // Mock exam mode state
  const [mockExam, setMockExam] = useState(false);
  const [examDuration, setExamDuration] = useState<20 | 30>(20);
  const [strictExam, setStrictExam] = useState(true);
  const [examStartedAt, setExamStartedAt] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [examAnswers, setExamAnswers] = useState<Record<string, OptionKey>>({});
  const [examResult, setExamResult] = useState<TimedExamResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'skipped' | 'correct'>('all');
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);

  const errorsRef = useRef<Partial<Record<SubjectId, string>>>({});
  const storageRef = useRef<Storage | null>(null);
  const lock = useRef(false);
  const submittedRef = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const questionCardRef = useRef<HTMLElement>(null);

  const activeSubject = getSubject(subject) ?? SUBJECTS[0];
  const activeBank = banks[subject] ?? null;
  const error = actionError || (activeBank ? '' : (errors[subject] ?? ''));
  const isStrictRunning = mockExam && strictExam;

  const answered = isStrictRunning
    ? (attempt?.questions.reduce((total, item) => {
      if (item.inputFields?.length) {
        const vals = formValues[item.id] ?? {};
        return total + (item.inputFields.some((f) => (vals[f.key]?.trim() ?? '') !== '') ? 1 : 0);
      }
      return total + (examAnswers[item.id] ? 1 : 0);
    }, 0) ?? 0)
    : Object.keys(picks).length + Object.keys(formResults).length;

  const question = attempt?.questions[index];
  const attemptSize = attempt?.questions.length ?? 0;
  const subjectChapters = getSubjectChapters(subject);
  const counts: Partial<Record<SubjectId, number>> = {
    'ly-duoc': banks['ly-duoc']?.questions.length ?? 0,
    'ly-duoc-hard': banks['ly-duoc-hard']?.questions.length ?? 0,
    'hoa-vo-co': banks['hoa-vo-co']?.questions.length ?? 0,
    pldc: banks.pldc?.questions.length ?? 0,
    'pldc-hard': banks['pldc-hard']?.questions.length ?? 0,
    'modul-y-duoc': banks['modul-y-duoc']?.questions.length ?? 0,
  };
  const chapterCounts: Record<string, number> = {};
  for (const item of activeBank?.questions ?? []) {
    if (item.chapterId) chapterCounts[item.chapterId] = (chapterCounts[item.chapterId] ?? 0) + 1;
  }
  const hasAnyFormInSubject = Boolean(activeBank?.questions.some((item) => Boolean(item.inputFields?.length)));
  const chapterPool = subjectChapters.length > 0 && chapter !== 'all'
    ? (activeBank?.questions.filter((item) => item.chapterId === chapter) ?? [])
    : (activeBank?.questions ?? []);
  const modeCounts = hasAnyFormInSubject
    ? {
      all: chapterPool.length,
      choice: chapterPool.filter((item) => !item.inputFields?.length).length,
      form: chapterPool.filter((item) => Boolean(item.inputFields?.length)).length,
    }
    : undefined;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const param = params.get('subject');
    const initialSubject = isValidSubject(param) ? param : DEFAULT_SUBJECT;
    if (isValidSubject(param)) setSubject(param);
    const chapterParam = params.get('chapter');
    if (chapterParam && isValidChapterForSubject(initialSubject, chapterParam)) setChapter(chapterParam);

    let mounted = true;
    let storage: Storage;
    try { storage = window.localStorage; }
    catch { storage = createMemoryStorage(); }
    storageRef.current = storage;

    const currentBanks: Partial<Record<SubjectId, CachedBank>> = {};
    const initialSeen: Partial<Record<SubjectId, number>> = {};
    for (const item of SUBJECTS) {
      const cached = readCache(storage, item.id);
      if (cached) {
        currentBanks[item.id] = cached;
        initialSeen[item.id] = countValidSeen(cached, storage, item.id);
      }
    }
    if (Object.keys(currentBanks).length > 0) {
      setBanks({ ...currentBanks });
      setSeenCounts({ ...initialSeen });
    }

    let refreshing = false;
    const refreshAll = async () => {
      if (refreshing) return;
      refreshing = true;
      try {
        await Promise.all(SUBJECTS.map(async (item) => {
          try {
            const updated = await refreshCache(currentBanks[item.id] ?? null, storage, fetch, item.id);
            currentBanks[item.id] = updated;
            if (mounted) {
              setBanks((prev) => ({ ...prev, [item.id]: updated }));
              setSeenCounts((prev) => ({ ...prev, [item.id]: countValidSeen(updated, storage, item.id) }));
              errorsRef.current[item.id] = '';
              setErrors((prev) => ({ ...prev, [item.id]: '' }));
            }
          } catch (err) {
            if (mounted && !currentBanks[item.id]) {
              const message = err instanceof Error ? err.message : 'Không tải được ngân hàng câu hỏi.';
              errorsRef.current[item.id] = message;
              setErrors((prev) => ({ ...prev, [item.id]: message }));
            }
          }
        }));
      } finally { refreshing = false; }
    };

    void refreshAll();
    const interval = window.setInterval(() => { if (document.visibilityState === 'visible') void refreshAll(); }, 5 * 60 * 1000);
    window.addEventListener('online', refreshAll);
    return () => { mounted = false; window.clearInterval(interval); window.removeEventListener('online', refreshAll); };
  }, []);

  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [screen, index]);
  useEffect(() => {
    if (screen !== 'exam') return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [screen]);

  const finishExam = useCallback((timedOut = false) => {
    if (!attempt || submittedRef.current) return;
    submittedRef.current = true;
    const choiceMap: Record<string, OptionKey | undefined> = {};
    if (isStrictRunning) {
      for (const [qid, key] of Object.entries(examAnswers)) choiceMap[qid] = key;
    } else {
      for (const [qid, list] of Object.entries(picks)) {
        const last = list.at(-1);
        if (last) choiceMap[qid] = last;
      }
    }
    const graded = gradeMockAttempt(attempt.questions, choiceMap, formValues);
    const durationMs = examDuration * 60 * 1000;
    const elapsedSeconds = examStartedAt
      ? Math.round((finishTime(examStartedAt, Date.now(), durationMs) - examStartedAt) / 1000)
      : 0;
    setExamResult({
      ...graded,
      elapsedSeconds,
      timedOut,
      durationMinutes: examDuration,
      strictExam,
    });
    setShowSubmitConfirm(false);
    setReviewFilter('all');
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [attempt, examAnswers, examDuration, examStartedAt, formValues, isStrictRunning, picks, strictExam]);

  useEffect(() => {
    if (screen !== 'exam' || !mockExam || examStartedAt === null) return;
    const durationMs = examDuration * 60 * 1000;
    const tick = () => {
      const left = remainingSeconds(examStartedAt, Date.now(), durationMs);
      setSecondsLeft(left);
      if (left <= 0) finishExam(true);
    };
    tick();
    const timer = window.setInterval(tick, 500);
    return () => window.clearInterval(timer);
  }, [examDuration, examStartedAt, finishExam, mockExam, screen]);

  function selectSubject(next: SubjectId) {
    setSubject(next);
    setActionError('');
    setQuestionMode('all');
    const nextChapter = chapter !== 'all' && isValidChapterForSubject(next, chapter) ? chapter : 'all';
    if (nextChapter !== chapter) setChapter(nextChapter);
    const url = new URL(window.location.href);
    if (next === DEFAULT_SUBJECT) url.searchParams.delete('subject');
    else url.searchParams.set('subject', next);
    if (nextChapter === 'all') url.searchParams.delete('chapter');
    else url.searchParams.set('chapter', nextChapter);
    window.history.replaceState(null, '', url.pathname + url.search);
  }

  function selectChapter(nextChapter: string) {
    setChapter(nextChapter);
    setActionError('');
    const url = new URL(window.location.href);
    if (nextChapter === 'all') url.searchParams.delete('chapter');
    else url.searchParams.set('chapter', nextChapter);
    window.history.replaceState(null, '', url.pathname + url.search);
  }

  async function start() {
    if (lock.current) return;
    lock.current = true; setBusy(true); setActionError('');
    try {
      if (!activeBank) throw new Error(errorsRef.current[subject] || 'Ngân hàng câu hỏi đang tải. Hãy thử lại.');
      const storage = storageRef.current ?? createMemoryStorage();
      storageRef.current = storage;
      const chapterScope = subjectChapters.length > 0 && chapter !== 'all' ? chapter : '';
      const activeMode: QuestionMode = hasAnyFormInSubject ? questionMode : 'all';
      const modeScope = activeMode !== 'all' ? `mode-${activeMode}` : '';
      const scopeKey = [chapterScope, modeScope].filter(Boolean).join(':');
      const byChapter = chapterScope
        ? activeBank.questions.filter((item) => item.chapterId === chapterScope)
        : activeBank.questions;
      const pool = activeMode === 'choice'
        ? byChapter.filter((item) => !item.inputFields?.length)
        : activeMode === 'form'
          ? byChapter.filter((item) => Boolean(item.inputFields?.length))
          : byChapter;
      const { questions, seenCount } = sampleUnseenQuestions({ questions: pool }, storage, subject, 40, scopeKey);
      if (!scopeKey) setSeenCounts((prev) => ({ ...prev, [subject]: seenCount }));
      const next: Attempt = { token: crypto.randomUUID(), questions };
      submittedRef.current = false;
      setAttempt(next);
      setPicks({});
      setExamAnswers({});
      setFormValues({});
      setFormResults({});
      setExamResult(null);
      setShowSubmitConfirm(false);
      setIndex(0);
      if (mockExam) {
        setExamStartedAt(Date.now());
        setSecondsLeft(examDuration * 60);
      } else {
        setExamStartedAt(null);
        setSecondsLeft(0);
      }
      setScreen('exam');
      scrollToQuestionCard();
    } catch (err) { setActionError(err instanceof Error ? err.message : 'Không tạo được đề.'); }
    finally { lock.current = false; setBusy(false); }
  }

  function scrollToQuestionCard() {
    window.requestAnimationFrame(() => {
      if (window.matchMedia('(max-width: 680px)').matches && questionCardRef.current) {
        questionCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  const changeQuestion = (next: number) => { setIndex(next); scrollToQuestionCard(); };
  const questionPicks = question ? (picks[question.id] ?? []) : [];
  const lastPick = questionPicks.at(-1) ?? null;
  const isSolved = Boolean(!isStrictRunning && question && lastPick && lastPick === question.correctKey);
  const wrongCount = !isStrictRunning && question ? questionPicks.filter((key) => key !== question.correctKey).length : 0;
  const isExhausted = Boolean(!isStrictRunning && question && !isSolved && wrongCount >= 2);
  const isLocked = isSolved || isExhausted;
  const wrongExplanation = !isStrictRunning && question && lastPick && !isSolved ? question.optionExplanations?.[lastPick] : undefined;
  const activeChapterInfo = chapter !== 'all' ? (subjectChapters.find((item) => item.id === chapter) ?? null) : null;
  const fields = question?.inputFields;
  const formResult = !isStrictRunning && question ? formResults[question.id] : undefined;
  const formLocked = Boolean(formResult && (formResult.correct || formResult.tries >= 2));

  function selectOption(key: OptionKey) {
    if (!question || busy) return;
    if (isStrictRunning) {
      setExamAnswers((current) => ({ ...current, [question.id]: key }));
      return;
    }
    if (isLocked || questionPicks.includes(key)) return;
    setPicks((current) => ({ ...current, [question.id]: [...(current[question.id] ?? []), key] }));
  }

  function submitFields(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!question || !fields || busy || formLocked || isStrictRunning) return;
    const values = formValues[question.id] ?? {};
    const correct = fields.every((field) => matchFieldAnswer(field, values[field.key] ?? ''));
    setFormResults((current) => ({
      ...current, [question.id]: { tries: (current[question.id]?.tries ?? 0) + 1, correct },
    }));
  }

  const filteredReview = examResult
    ? examResult.review.filter((item) => {
      if (reviewFilter === 'wrong') return !item.isCorrect && !item.isSkipped;
      if (reviewFilter === 'skipped') return item.isSkipped;
      if (reviewFilter === 'correct') return item.isCorrect;
      return true;
    })
    : [];

  return <>
    <a href="#main" className="skip-link">Đến nội dung chính</a>
    <header className="header container">
      <a className="brand" href="/" aria-label="Uni, trang chủ" onClick={(event) => {
        if (screen !== 'home') { event.preventDefault(); setScreen('home'); setActionError(''); }
      }}>
        <span className="brand-mark">u<span>.</span></span>
        <span className="brand-name">uni<span>{activeSubject.name}</span></span>
      </a>
    </header>
    <main id="main" className="container">
      <div className="error-box" role="alert" hidden={!error}>{error}</div>
      <span className="sr-only" role="status">{busy ? 'Đang xử lý, vui lòng chờ.' : ''}</span>
      {screen === 'home' && <>
        <Home
          subjects={SUBJECTS}
          selectedSubject={subject}
          onSelectSubject={selectSubject}
          counts={counts}
          seenCounts={seenCounts}
          chapters={subjectChapters}
          selectedChapter={chapter}
          onSelectChapter={selectChapter}
          chapterCounts={chapterCounts}
          questionMode={questionMode}
          onSelectQuestionMode={setQuestionMode}
          modeCounts={modeCounts}
          mockExam={mockExam}
          onToggleMockExam={() => setMockExam((prev) => !prev)}
          examDuration={examDuration}
          onSelectExamDuration={setExamDuration}
          strictExam={strictExam}
          onToggleStrictExam={() => setStrictExam((prev) => !prev)}
          busy={busy}
          start={start}
        />
        {error && <p className="error-message" role="alert">{error}</p>}
      </>}
      {screen === 'exam' && question && <>
        <div className="page-heading">
          <div>
            <p className="eyebrow">{activeSubject.name.toUpperCase()}{activeChapterInfo ? ` · ${activeChapterInfo.shortName.toUpperCase()}` : ''}</p>
            <h1>
              {isStrictRunning
                ? 'Thi thử · Giả lập thi thật'
                : mockExam
                  ? 'Thi thử có tính giờ'
                  : 'Tự chọn đáp án, xem giải thích ngay.'}
            </h1>
          </div>
          {mockExam ? (
            <span className={`quiet-badge timer-badge${secondsLeft <= 120 ? ' timer-warning' : ''}`} role="timer" aria-live="off">
              ⏱ {formatTime(secondsLeft)} · {attemptSize} câu
            </span>
          ) : (
            <span className="quiet-badge">{attemptSize} câu · Không giới hạn giờ</span>
          )}
        </div>
        <div className="exam-layout">
          <section className="card question-card" ref={questionCardRef} aria-labelledby="question-title">
            <div className="question-meta">
              <span>CÂU {String(index + 1).padStart(2, '0')} / {String(attemptSize).padStart(2, '0')}</span>
              <span>
                {question.chapterName
                  ? `${question.chapterName}${fields ? ' · Tự luận điền kết quả' : ''}`
                  : (fields ? 'Tự luận trắc nghiệm · Điền kết quả' : 'Một đáp án đúng')}
              </span>
            </div>
            <h2 id="question-title" ref={heading} tabIndex={-1}><RichText text={question.prompt} /></h2>
            {fields ? <form onSubmit={submitFields}>
              <fieldset className="options" disabled={busy || (!isStrictRunning && formLocked)}>
                <legend className="sr-only">Điền kết quả số</legend>
                <div className={`integer-fields${fields.length === 1 ? ' single-field' : fields.length === 2 ? ' two-fields' : ''}`}>
                  {fields.map((field) => <label key={field.key}>
                    <span className="field-label">
                      <RichText text={field.label} />
                      {field.unit ? <small className="field-unit"> ({field.unit})</small> : null}
                    </span>
                    <input
                      type="text"
                      inputMode={field.type === 'number' ? 'decimal' : 'numeric'}
                      autoComplete="off"
                      placeholder={field.type === 'number' ? 'Nhập kết quả số (VD: 4,76)' : 'Nhập số nguyên (VD: 2)'}
                      required
                      value={formValues[question.id]?.[field.key] ?? ''}
                      onChange={(event) => {
                        const value = event.target.value;
                        setFormValues((current) => ({
                          ...current, [question.id]: { ...current[question.id], [field.key]: value },
                        }));
                      }}
                    />
                  </label>)}
                </div>
                <p className="muted small field-hint">
                  {fields.some((f) => f.type === 'number')
                    ? 'Điền kết quả số: chấp nhận cả dấu phẩy (4,76) lẫn dấu chấm (4.76), kèm dấu trừ nếu âm.'
                    : 'Điền kết quả số nguyên (kèm dấu trừ nếu giá trị âm).'}
                </p>
                {!isStrictRunning && <button type="submit" className="button secondary">Kiểm tra kết quả</button>}
              </fieldset>
              {!isStrictRunning && formResult && <div className={`explanation ${formResult.correct ? 'explanation-correct' : 'explanation-wrong'}`} role="status">
                <strong>{formResult.correct ? 'CHÍNH XÁC' : formLocked ? 'CHƯA ĐÚNG · ĐÁP ÁN CHUẨN' : 'CHƯA ĐÚNG · CÒN 1 LẦN THỬ'}</strong>
                {formLocked ? <>
                  <p><strong>Kết quả:</strong> {fields.map((field) => `${field.label} = ${formatFieldAnswer(field)}`).join(' ; ')}</p>
                  <p><RichText text={question.explanation} /></p>
                </> : (
                  <p>
                    {fields.length > 1
                      ? `Có ${fields.filter((f) => !matchFieldAnswer(f, formValues[question.id]?.[f.key] ?? '')).length}/${fields.length} ô chưa khớp. Hãy kiểm tra lại dấu, đơn vị và quy tắc làm tròn (còn 1 lần thử).`
                      : 'Kết quả chưa khớp. Hãy kiểm tra lại phép tính, dấu âm/dương, đơn vị quy đổi và chữ số làm tròn theo yêu cầu đề (còn 1 lần thử).'}
                  </p>
                )}
              </div>}
            </form> : <fieldset className="options" disabled={busy || (!isStrictRunning && isLocked)}>
              <legend className="sr-only">Chọn một đáp án</legend>
              {question.options.map((option) => {
                if (isStrictRunning) {
                  const isSelected = examAnswers[question.id] === option.key;
                  return <label key={option.key} className={`option ${isSelected ? 'selected' : ''}`}>
                    <input type="radio" name={question.id} value={option.key} checked={isSelected} onChange={() => selectOption(option.key)} />
                    <span className="option-key">{option.key}</span>
                    <span className="option-text"><RichText text={option.text} /></span>
                    <span className="option-check" aria-hidden="true" />
                  </label>;
                }
                const wasPicked = questionPicks.includes(option.key);
                const isOptionCorrect = (wasPicked || isExhausted) && option.key === question.correctKey;
                const isOptionWrong = wasPicked && option.key !== question.correctKey;
                const isLatest = lastPick === option.key;
                const optionDisabled = busy || isLocked || isOptionWrong;
                return <label key={option.key} className={`option ${isLatest ? 'selected' : ''} ${isOptionCorrect ? 'correct-option' : ''} ${isOptionWrong ? 'wrong-option' : ''} ${isOptionWrong && !isLocked ? 'option-tried' : ''}`}>
                  <input type="radio" name={question.id} value={option.key} checked={isLatest} disabled={optionDisabled} onChange={() => selectOption(option.key)} />
                  <span className="option-key">{option.key}</span>
                  <span className="option-text"><RichText text={option.text} /></span>
                  <span className="option-check" aria-hidden="true">{isOptionCorrect ? '✓' : isOptionWrong ? '×' : ''}</span>
                </label>;
              })}
            </fieldset>}
            {!isStrictRunning && lastPick && <div className={`explanation ${isSolved ? 'explanation-correct' : 'explanation-wrong'}`} role="status">
              <strong>
                {isSolved
                  ? 'CHÍNH XÁC'
                  : isExhausted
                    ? `CHƯA ĐÚNG · ĐÁP ÁN ${question.correctKey}`
                    : 'CHƯA ĐÚNG · CÒN 1 LẦN CHỌN LẠI'}
              </strong>
              {isSolved ? (
                <p><RichText text={question.explanation} /></p>
              ) : isExhausted ? (
                <>
                  {wrongExplanation && <p><RichText text={wrongExplanation} /></p>}
                  <p><RichText text={question.explanation} /></p>
                </>
              ) : (
                <p>
                  {wrongExplanation
                    ? <RichText text={wrongExplanation} />
                    : `Phương án ${lastPick} chưa chính xác. Hãy xem lại câu hỏi và chọn lại (bạn còn 1 lần thử).`}
                </p>
              )}
            </div>}
            <div className="question-bottom">
              <button className="button secondary" disabled={index === 0 || busy} onClick={() => changeQuestion(index - 1)}>Câu trước</button>
              <span className="muted small">
                {isStrictRunning ? 'Chế độ thi thật · Có thể đổi đáp án trước khi nộp' : 'Sai được chọn lại tối đa 1 lần'}
              </span>
              <button className="button primary" disabled={busy} onClick={() => changeQuestion((index + 1) % attemptSize)}>Câu {index === attemptSize - 1 ? 'đầu' : 'tiếp'} <span aria-hidden="true">→</span></button>
            </div>
          </section>
          <aside className="card navigator">
            <h2>Tiến độ</h2>
            <div className="progress-copy">
              <span role="status" aria-live="polite">{isStrictRunning ? 'Đã chọn' : 'Đã thử'} <strong>{answered}</strong></span>
              <span>/ {attemptSize} câu</span>
            </div>
            <progress value={answered} max={attemptSize} aria-label="Số câu đã làm" />
            <div className="question-grid">
              {attempt!.questions.map((item, position) => {
                const hasPicked = isStrictRunning
                  ? (item.inputFields?.length
                    ? item.inputFields.some((f) => (formValues[item.id]?.[f.key]?.trim() ?? '') !== '')
                    : Boolean(examAnswers[item.id]))
                  : ((picks[item.id]?.length ?? 0) > 0 || Boolean(formResults[item.id]));
                return <button key={item.id} disabled={busy} className={`${hasPicked ? 'answered' : ''} ${position === index ? 'current' : ''}`} onClick={() => changeQuestion(position)} aria-label={`Câu ${position + 1}, ${hasPicked ? 'đã làm' : 'chưa làm'}`} aria-current={position === index ? 'step' : undefined}>{position + 1}</button>;
              })}
            </div>
            <div className="grid-legend">
              <span><i className="filled" />{isStrictRunning ? 'Đã chọn' : 'Đã thử'}</span>
              <span><i />{isStrictRunning ? 'Chưa chọn' : 'Chưa thử'}</span>
            </div>
            <div className="navigator-actions">
              {mockExam && (
                <button className="button primary full" onClick={() => setShowSubmitConfirm(true)} disabled={busy}>
                  Nộp bài thi
                </button>
              )}
              <button className="button secondary full" onClick={start} disabled={busy}>Đề mới</button>
              <button className="button secondary full" onClick={() => { setScreen('home'); setActionError(''); }} disabled={busy}>Đổi môn</button>
            </div>
            <p className="muted small navigator-note">
              {isStrictRunning
                ? `Thi thử ${examDuration} phút. Không hiện đáp án cho tới khi nộp bài.`
                : mockExam
                  ? `Thi thử ${examDuration} phút. Chọn sai được thử lại tối đa 1 lần.`
                  : 'Không giới hạn giờ. Chọn sai được thử lại tối đa 1 lần mỗi câu.'}
            </p>
          </aside>
        </div>
        {showSubmitConfirm && (
          <div className="modal-backdrop" role="presentation">
            <div className="submit-dialog submit-dialog-card" role="dialog" aria-modal="true" aria-labelledby="submit-dialog-title">
              <p className="eyebrow">XÁC NHẬN NỘP BÀI</p>
              <h2 id="submit-dialog-title">Kết thúc bài thi thử?</h2>
              <p>
                Bạn đã trả lời <strong>{answered}/{attemptSize}</strong> câu
                {attemptSize - answered > 0 ? ` (còn ${attemptSize - answered} câu chưa chọn)` : ''}.
                Sau khi nộp bài, hệ thống sẽ chấm điểm và hiển thị đáp án đúng/sai chi tiết.
              </p>
              <div className="dialog-actions">
                <button type="button" className="button secondary" onClick={() => setShowSubmitConfirm(false)}>Tiếp tục làm</button>
                <button type="button" className="button primary" onClick={() => finishExam(false)}>Xác nhận nộp bài</button>
              </div>
            </div>
          </div>
        )}
      </>}
      {screen === 'result' && examResult && <>
        <section className="card result-card" aria-labelledby="result-title">
          <div>
            <p className="eyebrow">
              KẾT QUẢ THI THỬ · {activeSubject.name.toUpperCase()} · {examResult.durationMinutes} PHÚT
              {examResult.timedOut ? ' · HẾT GIỜ TỰ NỘP' : ''}
            </p>
            <h1 id="result-title">
              {examResult.score10 >= 8
                ? 'Kết quả rất tốt!'
                : examResult.score10 >= 5
                  ? 'Đạt yêu cầu, tiếp tục củng cố.'
                  : 'Cần ôn tập thêm các câu sai.'}
            </h1>
            <div className="result-counts">
              <span>Đúng: <strong>{examResult.correct}</strong></span>
              <span>Sai: <strong>{examResult.wrong}</strong></span>
              <span>Bỏ trống: <strong>{examResult.skipped}</strong></span>
              <span>Thời gian làm: <strong>{formatTime(examResult.elapsedSeconds)}</strong></span>
            </div>
            <div className="result-actions">
              <button type="button" className="button primary" onClick={start}>Thi lại đề mới</button>
              <button type="button" className="button secondary" onClick={() => { setScreen('home'); setActionError(''); }}>Về trang chủ</button>
            </div>
          </div>
          <div className="score-circle">
            <div>
              <small>ĐIỂM HỆ 10</small>
              <strong>{examResult.score10}<span>/10</span></strong>
              <p>{examResult.correct}/{examResult.total} câu đúng</p>
            </div>
          </div>
        </section>

        <div className="review-heading">
          <div>
            <p className="eyebrow">CHI TIẾT BÀI LÀM</p>
            <h2>Xem lại đáp án đúng/sai</h2>
          </div>
          <div className="filter-group" role="group" aria-label="Lọc kết quả">
            {([
              ['all', `Tất cả (${examResult.total})`],
              ['wrong', `Sai (${examResult.wrong})`],
              ['skipped', `Bỏ trống (${examResult.skipped})`],
              ['correct', `Đúng (${examResult.correct})`],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={reviewFilter === key}
                onClick={() => setReviewFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {filteredReview.length === 0 ? (
          <div className="card empty-state muted">Không có câu nào trong mục lọc này.</div>
        ) : (
          <div className="review-list">
            {filteredReview.map((item) => {
              const q = item.question;
              const qNumber = attempt?.questions.findIndex((x) => x.id === q.id) ?? 0;
              return <article key={q.id} className="card review-card">
                <div className="review-meta">
                  <div>
                    <span>CÂU {String(qNumber + 1).padStart(2, '0')}</span>
                    {q.chapterName && <span className="muted">{q.chapterName}</span>}
                  </div>
                  <span className={`result-tag ${item.isCorrect ? 'correct' : 'incorrect'}`}>
                    {item.isCorrect ? 'Đúng' : item.isSkipped ? 'Bỏ trống' : 'Sai'}
                  </span>
                </div>
                <h3><RichText text={q.prompt} /></h3>
                {q.inputFields ? (
                  <div className="review-options">
                    {q.inputFields.map((field) => {
                      const val = item.submittedFields?.[field.key] ?? '';
                      const ok = matchFieldAnswer(field, val);
                      return <div key={field.key} className={`review-option ${ok ? 'correct-option' : 'wrong-option'}`}>
                        <b><RichText text={field.label} /></b>
                        <span>Bạn nhập: {val || 'Bỏ trống'} · Đáp án đúng: {formatFieldAnswer(field)}</span>
                      </div>;
                    })}
                  </div>
                ) : (
                  <div className="review-options">
                    {q.options.map((opt) => {
                      const isRight = opt.key === q.correctKey;
                      const isPickedWrong = item.selectedKey === opt.key && !isRight;
                      const isPickedRight = item.selectedKey === opt.key && isRight;
                      return <div key={opt.key} className={`review-option ${isRight ? 'correct-option' : isPickedWrong ? 'wrong-option' : ''}`}>
                        <b>{opt.key}.</b>
                        <span><RichText text={opt.text} /></span>
                        {isPickedRight && <small>Bạn chọn · Đúng</small>}
                        {isRight && !isPickedRight && <small>Đáp án đúng</small>}
                        {isPickedWrong && <small>Bạn chọn</small>}
                      </div>;
                    })}
                  </div>
                )}
                <div className="explanation">
                  <strong>GIẢI THÍCH</strong>
                  {!q.inputFields && !item.isCorrect && item.selectedKey && q.optionExplanations?.[item.selectedKey] && (
                    <p><RichText text={q.optionExplanations[item.selectedKey]!} /></p>
                  )}
                  <p><RichText text={q.explanation} /></p>
                </div>
              </article>;
            })}
          </div>
        )}
      </>}
    </main>
    <footer className="container footer"><span>Uni · {activeSubject.name}</span></footer>
  </>;
}
