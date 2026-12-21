import { notFound, redirect } from 'next/navigation';
import OopMindmapViewer from '../../components/oop-mindmap-viewer';
import { MINDMAP_SUBJECT_IDS, getMindmapForSubject } from '../../../lib/mindmaps.mjs';

export function generateStaticParams() {
  return MINDMAP_SUBJECT_IDS.filter((id) => id !== 'pldc').map((subject) => ({ subject }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  const spec = getMindmapForSubject(subject);
  if (!spec) {
    return {
      title: 'Sơ đồ tư duy · Uni Quiz',
    };
  }
  return {
    title: `${spec.title} · Uni Quiz`,
    description: spec.subtitle,
  };
}

export default async function SubjectMindmapPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  if (subject === 'pldc') redirect('/pldc/mindmap');
  const spec = getMindmapForSubject(subject);
  if (!spec) notFound();
  return <OopMindmapViewer key={spec.subjectId} spec={spec} />;
}
