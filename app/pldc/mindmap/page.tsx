import type { Metadata } from 'next';
import PldcMindmapClient from './mindmap-client';

export const metadata: Metadata = {
  title: 'Sơ đồ tư duy OOP · Pháp luật đại cương',
  description:
    'Sơ đồ tư duy SVG theo phương pháp hướng đối tượng và bao đóng (closure) chặt chẽ cho môn Pháp luật đại cương.',
};

export default function PldcMindmapPage() {
  return <PldcMindmapClient />;
}
