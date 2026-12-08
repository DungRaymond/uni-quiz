'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Attempt, OptionKey } from '../lib/types';
import RichText from './rich-text';
import Home from './home';
import { readCache, readSeenIds, refreshCache, sampleUnseenQuestions, type CachedBank } from '../lib/question-cache.mjs';
import { DEFAULT_SUBJECT, SUBJECTS, getSubject, getSubjectChapters, isValidChapterForSubject, isValidSubject, type SubjectId } from '../lib/subjects.mjs';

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
  const [banks, setBanks] = useState<Partial<Record<SubjectId, CachedBank>>>({});
  const [seenCounts, setSeenCounts] = useState<Partial<Record<SubjectId, number>>>({});
  const [errors, setErrors] = useState<Partial<Record<SubjectId, string>>>({});
  const [screen, setScreen] = useState<'home' | 'exam'>('home');
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [picks, setPicks] = useState<Record<string, OptionKey[]>>({});
  const [formValues, setFormValues] = useState<Record<string, Record<string, string>>>({});
  const [formResults, setFormResults] = useState<Record<string, { tries: number; correct: boolean }>>({});
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState('');
  const errorsRef = useRef<Partial<Record<SubjectId, string>>>({});
  const storageRef = useRef<Storage | null>(null);
  const lock = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const questionCardRef = useRef<HTMLElement>(null);

  const activeSubject = getSubject(subject) ?? SUBJECTS[0];
  const activeBank = banks[subject] ?? null;
  const error = actionError || (activeBank ? '' : (errors[subject] ?? ''));
  const answered = Object.keys(picks).length + Object.keys(formResults).length;
  const question = attempt?.questions[index];
  const attemptSize = attempt?.questions.length ?? 0;
  const subjectChapters = getSubjectChapters(subject);
  const counts: Partial<Record<SubjectId, number>> = {
    'ly-duoc': banks['ly-duoc']?.questions.length ?? 0,
    'ly-duoc-hard': banks['ly-duoc-hard']?.questions.length ?? 0,
    'hoa-vo-co': banks['hoa-vo-co']?.questions.length ?? 0,
    pldc: banks.pldc?.questions.length ?? 0,
    'pldc-hard': banks['pldc-hard']?.questions.length ?? 0,
  };
  const chapterCounts: Record<string, number> = {};
  for (const item of activeBank?.questions ?? []) {
    if (item.chapterId) chapterCounts[item.chapterId] = (chapterCounts[item.chapterId] ?? 0) + 1;
  }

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

  function selectSubject(next: SubjectId) {
    setSubject(next);
    setActionError('');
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
      const scopeKey = subjectChapters.length > 0 && chapter !== 'all' ? chapter : '';
      const pool = scopeKey
        ? activeBank.questions.filter((item) => item.chapterId === scopeKey)
        : activeBank.questions;
      const { questions, seenCount } = sampleUnseenQuestions({ questions: pool }, storage, subject, 40, scopeKey);
      if (!scopeKey) setSeenCounts((prev) => ({ ...prev, [subject]: seenCount }));
      const next: Attempt = { token: crypto.randomUUID(), questions };
      setAttempt(next); setPicks({}); setIndex(0); setScreen('exam');
      setFormValues({});
      setFormResults({});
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
  const isSolved = Boolean(question && lastPick && lastPick === question.correctKey);
  const wrongCount = question ? questionPicks.filter((key) => key !== question.correctKey).length : 0;
  const isExhausted = Boolean(question && !isSolved && wrongCount >= 2);
  const isLocked = isSolved || isExhausted;
  const wrongExplanation = question && lastPick && !isSolved ? question.optionExplanations?.[lastPick] : undefined;
  const activeChapterInfo = chapter !== 'all' ? (subjectChapters.find((item) => item.id === chapter) ?? null) : null;
  const fields = question?.inputFields;
  const formResult = question && formResults[question.id];
  const formLocked = Boolean(formResult && (formResult.correct || formResult.tries >= 2));

  function selectOption(key: OptionKey) {
    if (!question || busy || isLocked || questionPicks.includes(key)) return;
    setPicks((current) => ({ ...current, [question.id]: [...(current[question.id] ?? []), key] }));
  }

  function submitFields(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!question || !fields || busy || formLocked) return;
    const values = formValues[question.id] ?? {};
    const correct = fields.every((field) => /^[+-]?\d+$/.test(values[field.key]?.trim() ?? '')
      && Number(values[field.key]) === field.answer);
    setFormResults((current) => ({
      ...current, [question.id]: { tries: (current[question.id]?.tries ?? 0) + 1, correct },
    }));
  }

  return <>
    <a href="#main" className="skip-link">Đến nội dung chính</a>
    <header className="header container">
      <a className="brand" href="/" aria-label="Uni, trang chủ" onClick={(event) => {
        if (screen === 'exam') { event.preventDefault(); setScreen('home'); setActionError(''); }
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
          busy={busy}
          start={start}
        />
        {error && <p className="error-message" role="alert">{error}</p>}
      </>}
      {screen === 'exam' && question && <>
        <div className="page-heading">
          <div>
            <p className="eyebrow">{activeSubject.name.toUpperCase()}{activeChapterInfo ? ` · ${activeChapterInfo.shortName.toUpperCase()}` : ''}</p>
            <h1>Tự chọn đáp án, xem giải thích ngay.</h1>
          </div>
          <span className="quiet-badge">{attemptSize} câu · Không giới hạn giờ</span>
        </div>
        <div className="exam-layout">
          <section className="card question-card" ref={questionCardRef} aria-labelledby="question-title">
            <div className="question-meta">
              <span>CÂU {String(index + 1).padStart(2, '0')} / {String(attemptSize).padStart(2, '0')}</span>
              <span>{question.chapterName ?? (fields ? 'Điền giá trị' : 'Một đáp án đúng')}</span>
            </div>
            <h2 id="question-title" ref={heading} tabIndex={-1}><RichText text={question.prompt} /></h2>
            {fields ? <form onSubmit={submitFields}>
              <fieldset className="options" disabled={busy || formLocked}>
                <legend className="sr-only">Điền các giá trị</legend>
                <div className="integer-fields">
                  {fields.map((field) => <label key={field.key}>
                    <span>{field.label}</span>
                    <input type="number" step="1" required value={formValues[question.id]?.[field.key] ?? ''}
                      onChange={(event) => {
                        const value = event.target.value;
                        setFormValues((current) => ({
                          ...current, [question.id]: { ...current[question.id], [field.key]: value },
                        }));
                      }} />
                  </label>)}
                </div>
                <button type="submit" className="button secondary">Kiểm tra</button>
              </fieldset>
              {formResult && <div className={`explanation ${formResult.correct ? 'explanation-correct' : 'explanation-wrong'}`} role="status">
                <strong>{formResult.correct ? 'CHÍNH XÁC' : formLocked ? 'CHƯA ĐÚNG' : 'CHƯA ĐÚNG · CÒN 1 LẦN THỬ'}</strong>
                {formLocked && <>
                  <p>{fields.map((field) => `${field.label} = ${field.answer}`).join('; ')}</p>
                  <p><RichText text={question.explanation} /></p>
                </>}
              </div>}
            </form> : <fieldset className="options" disabled={busy || isLocked}>
              <legend className="sr-only">Chọn một đáp án</legend>
              {question.options.map((option) => {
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
            {lastPick && <div className={`explanation ${isSolved ? 'explanation-correct' : 'explanation-wrong'}`} role="status">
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
              <span className="muted small">Sai được chọn lại tối đa 1 lần</span>
              <button className="button primary" disabled={busy} onClick={() => changeQuestion((index + 1) % attemptSize)}>Câu {index === attemptSize - 1 ? 'đầu' : 'tiếp'} <span aria-hidden="true">→</span></button>
            </div>
          </section>
          <aside className="card navigator">
            <h2>Tiến độ</h2>
            <div className="progress-copy"><span role="status" aria-live="polite">Đã thử <strong>{answered}</strong></span><span>/ {attemptSize} câu</span></div>
            <progress value={answered} max={attemptSize} aria-label="Số câu đã thử" />
            <div className="question-grid">
              {attempt!.questions.map((item, position) => {
                const hasPicked = (picks[item.id]?.length ?? 0) > 0 || Boolean(formResults[item.id]);
                return <button key={item.id} disabled={busy} className={`${hasPicked ? 'answered' : ''} ${position === index ? 'current' : ''}`} onClick={() => changeQuestion(position)} aria-label={`Câu ${position + 1}, ${hasPicked ? 'đã thử' : 'chưa thử'}`} aria-current={position === index ? 'step' : undefined}>{position + 1}</button>;
              })}
            </div>
            <div className="grid-legend"><span><i className="filled" />Đã thử</span><span><i />Chưa thử</span></div>
            <div className="navigator-actions">
              <button className="button secondary full" onClick={start} disabled={busy}>Đề mới</button>
              <button className="button secondary full" onClick={() => { setScreen('home'); setActionError(''); }} disabled={busy}>Đổi môn</button>
            </div>
            <p className="muted small navigator-note">Không giới hạn giờ. Chọn sai được thử lại tối đa 1 lần mỗi câu.</p>
          </aside>
        </div>
      </>}
    </main>
    <footer className="container footer"><span>Uni · {activeSubject.name}</span></footer>
  </>;
}
