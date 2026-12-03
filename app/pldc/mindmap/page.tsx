import type { Metadata } from 'next';
import PldcMindmapClient from './mindmap-client';

export const metadata: Metadata = {
  title: 'Sơ đồ tư duy hướng đối tượng · Pháp luật đại cương',
  description:
    'Sơ đồ tư duy trực quan theo phương pháp hướng đối tượng và bao đóng chặt chẽ cho môn Pháp luật đại cương.',
};

export default function PldcMindmapPage() {
  return <PldcMindmapClient />;
}
