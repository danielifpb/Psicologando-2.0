import type { SupportMaterial } from '../types/domain';
import { apiGet } from './api';
export const listSupportMaterials = (signal: AbortSignal) => apiGet<SupportMaterial[]>('/v1/materials', signal);
