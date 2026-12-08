import 'server-only';
import pldcBankData from '../data/pldc-bank.json';
import pldcHardBankData from '../data/pldc-hard-bank.json';
import lyDuocHardBankData from '../data/ly-duoc-hard-bank.json';
import hoaVoCoBankData from '../data/hoa-vo-co-bank.json';
import { validateBank } from './quiz-core.mjs';
import { loadBank as loadSupabaseBank, saveResult } from './supabase.mjs';
import { DEFAULT_SUBJECT, type SubjectId } from './subjects.mjs';

export function loadBank(subject: SubjectId = DEFAULT_SUBJECT) {
  if (subject === 'pldc') return Promise.resolve(validateBank(pldcBankData));
  if (subject === 'pldc-hard') return Promise.resolve(validateBank(pldcHardBankData));
  if (subject === 'ly-duoc-hard') return Promise.resolve(validateBank(lyDuocHardBankData));
  if (subject === 'hoa-vo-co') return Promise.resolve(validateBank(hoaVoCoBankData));
  if (subject === 'ly-duoc') return loadSupabaseBank();
  throw new Error('Môn học không hợp lệ.');
}

export { saveResult };
