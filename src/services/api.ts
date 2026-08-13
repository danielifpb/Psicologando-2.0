const API_URL = process.env.EXPO_PUBLIC_API_URL;

export class ApiConfigurationError extends Error {}

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  if (!API_URL) throw new ApiConfigurationError('Backend ainda não configurado.');
  const response = await fetch(`${API_URL}${path}`, { signal, headers: { Accept: 'application/json' } });
  if (!response.ok) throw new Error(`Falha ao consultar o serviço (${response.status}).`);
  return response.json() as Promise<T>;
}

// Credenciais de fornecedores ficam exclusivamente no backend. O app recebe apenas
// dados já validados e normalizados pela API própria do Psicologando.
