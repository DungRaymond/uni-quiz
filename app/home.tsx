import type { SubjectId, SubjectInfo } from '../lib/subjects.mjs';

type Props = {
  subjects: SubjectInfo[];
  selectedSubject: SubjectId;
  onSelectSubject: (id: SubjectId) => void;
  counts: Partial<Record<SubjectId, number>>;
  seenCounts?: Partial<Record<SubjectId, number>>;
  busy: boolean;
  start: () => void;
};

export default function Home({ subjects, selectedSubject, onSelectSubject, counts, seenCounts = {}, busy, start }: Props) {
  const bankSize = counts[selectedSubject] ?? 0;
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
    <p className="home-simple-count">{bankSize ? `${bankSize} câu trong ngân hàng` : 'Đang tải câu hỏi…'} · Mỗi lượt 30 câu ngẫu nhiên</p>
    <button className="button primary" onClick={start} disabled={busy || bankSize < 30}>
      {busy ? 'Đang chuẩn bị…' : 'Bắt đầu luyện'} <span aria-hidden="true">→</span>
    </button>
  </section>;
}
