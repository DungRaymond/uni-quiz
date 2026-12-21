'use client';

import OopMindmapViewer from '../../components/oop-mindmap-viewer';
import { PLDC_MINDMAP_SPEC } from '../../../lib/pldc-mindmap.mjs';

export default function PldcMindmapClient() {
  return <OopMindmapViewer spec={PLDC_MINDMAP_SPEC} />;
}
