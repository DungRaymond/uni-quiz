import Link from 'next/link';
import type { PldcChapterInfo, SubjectId, SubjectInfo } from '../lib/subjects.mjs';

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
  busy,
  start,
}: Props) {
  const totalBankSize = counts[selectedSubject] ?? 0;
  const hasChapters = chapters.length > 0;
  const activePoolSize = hasChapters && selectedChapter !== 'all'
    ? (chapterCounts[selectedChapter] ?? 0)
    : totalBankSize;
  const drawSize = Math.min(40, activePoolSize);
  const canStart = hasChapters ? activePoolSize > 0 : activePoolSize >= 40;

  return <section className="home-simple" aria-labelledby="home-title">
    <h1 id="home-title">Chọn môn luyện tập</h1>
    <div className="subject-picker" role="radiogroup" aria-label="Môn học">
      {subjects.map((subject) => {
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
    {hasChapters && onSelectChapter && (
      <div className="chapter-picker" role="radiogroup" aria-label="Chủ đề chương Pháp luật đại cương">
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
    <p className="home-simple-count">
      {activePoolSize ? `${activePoolSize} câu trong phần đã chọn` : 'Đang tải câu hỏi…'}
      {drawSize > 0 ? ` · Mỗi lượt ${drawSize} câu ngẫu nhiên` : ''}
    </p>
    <div className="home-actions">
      <button className="button primary" onClick={start} disabled={busy || !canStart}>
        {busy ? 'Đang chuẩn bị…' : 'Bắt đầu luyện'} <span aria-hidden="true">→</span>
      </button>
      {(selectedSubject === 'pldc' || selectedSubject === 'pldc-hard') && (
        <Link className="button secondary" href="/pldc/mindmap">
          Sơ đồ tư duy hướng đối tượng
        </Link>
      )}
    </div>
  </section>;
}
