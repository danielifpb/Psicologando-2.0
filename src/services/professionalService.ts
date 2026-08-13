import type { Professional } from '../types/domain';
import { apiGet } from './api';
export type ProfessionalFilters = { city?: string; state?: string; specialty?: string };
export const listProfessionals = (signal: AbortSignal, filters: ProfessionalFilters = {}) => {
  const query = new URLSearchParams(Object.entries(filters).filter((item): item is [string, string] => Boolean(item[1]))).toString();
  return apiGet<Professional[]>(`/v1/professionals${query ? `?${query}` : ''}`, signal);
};
