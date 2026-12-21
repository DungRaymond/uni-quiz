import Link from 'next/link';
import { getMindmapHref } from '../lib/mindmaps.mjs';
import { SUBJECT_GROUPS, type PldcChapterInfo, type SubjectId, type SubjectInfo } from '../lib/subjects.mjs';

export type QuestionMode = 'all' | 'choice' | 'form';

type Props = {
  subjects: SubjectInfo[];
  selectedSubject: SubjectId;
  onSelectSubject: (id: SubjectId) => void;
  counts: Partial<Record<SubjectId, number>>;
  seenCounts?: Partial<Record<SubjectId, number>>;
  chapters?: PldcChapterInfo[];
  selectedChapter?: string;
  onSelectChapter?: (chapterId: string) => void;
  chapterCounts?: Record<string, number>;
  questionMode?: QuestionMode;
  onSelectQuestionMode?: (mode: QuestionMode) => void;
  modeCounts?: { all: number; choice: number; form: number };
  mockExam: boolean;
  onToggleMockExam: () => void;
  examDuration: 20 | 30;
  onSelectExamDuration: (minutes: 20 | 30) => void;
  strictExam: boolean;
  onToggleStrictExam: () => void;
  busy: boolean;
  start: () => void;
};

export default function Home({
  subjects,
  selectedSubject,
  onSelectSubject,
  counts,
  seenCounts = {},
  chapters = [],
  selectedChapter = 'all',
  onSelectChapter,
  chapterCounts = {},
  questionMode = 'all',
  onSelectQuestionMode,
  modeCounts,
  mockExam,
  onToggleMockExam,
  examDuration,
  onSelectExamDuration,
  strictExam,
  onToggleStrictExam,
  busy,
  start,
}: Props) {
  const totalBankSize = counts[selectedSubject] ?? 0;
  const hasChapters = chapters.length > 0;
  const hasFormFilter = Boolean(modeCounts && modeCounts.form > 0 && onSelectQuestionMode);
  const chapterPoolSize = hasChapters && selectedChapter !== 'all'
    ? (chapterCounts[selectedChapter] ?? 0)
    : totalBankSize;
  const activePoolSize = hasFormFilter && modeCounts
    ? modeCounts[questionMode]
    : chapterPoolSize;
  const drawSize = Math.min(40, activePoolSize);
  const canStart = (hasChapters || hasFormFilter) ? activePoolSize > 0 : activePoolSize >= 40;

  return <section className="home-simple" aria-labelledby="home-title">
    <h1 id="home-title">Chọn môn luyện tập</h1>
    <div className="subject-groups" role="radiogroup" aria-label="Môn học">
      {SUBJECT_GROUPS.map((group) => {
        const groupSubjects = subjects.filter((subject) => subject.group === group.id);
        if (groupSubjects.length === 0) return null;
        return <section key={group.id} className="subject-group" aria-labelledby={`subject-group-${group.id}`}>
          <h2 id={`subject-group-${group.id}`} className="subject-group-title">{group.name}</h2>
          <div className="subject-picker">
            {groupSubjects.map((subject) => {
              const count = counts[subject.id] ?? 0;
              const seen = seenCounts[subject.id] ?? 0;
              const active = subject.id === selectedSubject;
              return <button
                key={subject.id}
                type="button"
                role="radio"
                aria-checked={active}
                className={`subject-card${active ? ' active' : ''}`}
                onClick={() => onSelectSubject(subject.id)}
              >
                <strong>{subject.name}</strong>
                <span>{count ? `${count} câu${seen ? ` · đã qua ${Math.min(seen, count)}` : ''}` : 'Đang tải…'}</span>
              </button>;
            })}
          </div>
        </section>;
      })}
    </div>
    {hasChapters && onSelectChapter && (
      <div className="chapter-picker" role="radiogroup" aria-label="Chủ đề chương">
        <button
          type="button"
          role="radio"
          aria-checked={selectedChapter === 'all'}
          className={`chapter-pill${selectedChapter === 'all' ? ' active' : ''}`}
          onClick={() => onSelectChapter('all')}
        >
          Tất cả ({totalBankSize})
        </button>
        {chapters.map((chapter) => {
          const count = chapterCounts[chapter.id] ?? 0;
          const active = selectedChapter === chapter.id;
          return <button
            key={chapter.id}
            type="button"
            role="radio"
            aria-checked={active}
            className={`chapter-pill${active ? ' active' : ''}`}
            onClick={() => onSelectChapter(chapter.id)}
            title={chapter.name}
          >
            {chapter.shortName} ({count})
          </button>;
        })}
      </div>
    )}
    {hasFormFilter && modeCounts && onSelectQuestionMode && (
      <div className="chapter-picker mode-picker" role="radiogroup" aria-label="Dạng câu hỏi">
        {([
          ['all', `Tất cả dạng câu (${modeCounts.all})`],
          ['choice', `Trắc nghiệm A–D (${modeCounts.choice})`],
          ['form', `Tự luận điền kết quả (${modeCounts.form})`],
        ] as const).map(([modeKey, label]) => {
          const active = questionMode === modeKey;
          return <button
            key={modeKey}
            type="button"
            role="radio"
            aria-checked={active}
            className={`chapter-pill${active ? ' active' : ''}`}
            onClick={() => onSelectQuestionMode(modeKey)}
          >
            {label}
          </button>;
        })}
      </div>
    )}
    <div className="mock-exam-box">
      <button
        type="button"
        className={`chapter-pill mock-exam-toggle${mockExam ? ' active' : ''}`}
        aria-pressed={mockExam}
        onClick={onToggleMockExam}
      >
        {mockExam ? '✓ Chế độ thi thử: Đang bật' : 'Bật chế độ làm bài thi thử'}
      </button>
      {mockExam && (
        <div className="mock-exam-panel" role="group" aria-label="Tùy chọn thi thử">
          <div className="mock-exam-row">
            <span className="mock-exam-label">Thời gian:</span>
            <div className="mock-exam-pills" role="radiogroup" aria-label="Thời gian thi thử">
              {([20, 30] as const).map((minutes) => (
                <button
                  key={minutes}
                  type="button"
                  role="radio"
                  aria-checked={examDuration === minutes}
                  className={`chapter-pill${examDuration === minutes ? ' active' : ''}`}
                  onClick={() => onSelectExamDuration(minutes)}
                >
                  Thi {minutes} phút
                </button>
              ))}
            </div>
          </div>
          <div className="mock-exam-row">
            <span className="mock-exam-label">Hình thức:</span>
            <button
              type="button"
              className={`chapter-pill${strictExam ? ' active' : ''}`}
              aria-pressed={strictExam}
              onClick={onToggleStrictExam}
            >
              {strictExam ? '✓ Giả lập thi thật' : 'Giả lập thi thật (Đang tắt)'}
            </button>
          </div>
          <p className="mock-exam-hint">
            {strictExam
              ? 'Không hiển thị đáp án đúng/sai khi làm bài; xem điểm và kết quả đúng/sai sau khi nộp kết thúc bài thi.'
              : 'Tính giờ đếm ngược nhưng vẫn hiển thị giải thích ngay khi chọn đáp án.'}
          </p>
        </div>
      )}
    </div>
    <p className="home-simple-count">
      {activePoolSize ? `${activePoolSize} câu trong phần đã chọn` : 'Đang tải câu hỏi…'}
      {drawSize > 0 ? ` · Mỗi lượt ${drawSize} câu ngẫu nhiên` : ''}
      {mockExam ? ` · Thi thử ${examDuration} phút` : ''}
    </p>
    <div className="home-actions">
      <button className="button primary" onClick={start} disabled={busy || !canStart}>
        {busy
          ? 'Đang chuẩn bị…'
          : mockExam
            ? `Bắt đầu thi thử (${examDuration} phút)`
            : 'Bắt đầu luyện'}{' '}
        <span aria-hidden="true">→</span>
      </button>
      {getMindmapHref(selectedSubject) && (
        <Link className="button secondary" href={getMindmapHref(selectedSubject)!}>
          Sơ đồ tư duy hướng đối tượng
        </Link>
      )}
    </div>
  </section>;
}
