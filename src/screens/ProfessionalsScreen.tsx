import { useCallback } from 'react';
import { ActivityIndicator, StyleSheet, Text } from 'react-native';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { RemoteState } from '../components/RemoteState';
import { useRemoteResource } from '../hooks/useRemoteResource';
import { listProfessionals } from '../services/professionalService';
import { colors } from '../theme/tokens';

export function ProfessionalsScreen() {
  const loader = useCallback((signal: AbortSignal) => listProfessionals(signal), []);
  const resource = useRemoteResource(loader);
  return (
    <Screen eyebrow="Rede de cuidado" title="Profissionais">
      <Text style={styles.intro}>Este diretório só exibirá profissionais de uma fonte ou parceria confiável, consentida e verificável — nunca resultados de uma busca genérica na web.</Text>
      {resource.status === 'loading' ? <Card><ActivityIndicator accessibilityLabel="Carregando profissionais" color={colors.graphite} /><Text style={styles.center}>Consultando o diretório…</Text></Card> : null}
      {resource.status === 'error' ? <RemoteState title="Diretório ainda não conectado" message={`${resource.message ?? 'Serviço indisponível'} É necessário escolher a fonte e definir filtros de localidade e especialidade.`} onRetry={resource.retry} /> : null}
      {resource.status === 'empty' ? <RemoteState title="Nenhum profissional encontrado" message="Tente outros filtros quando a pesquisa estiver disponível." onRetry={resource.retry} /> : null}
      {resource.status === 'success' ? resource.data.map((person) => <Card key={person.id}><Text style={styles.title}>{person.name}</Text><Text style={styles.detail}>{person.specialties.join(' • ')}</Text><Text style={styles.detail}>{person.city} · {person.state}</Text>{person.registration ? <Text style={styles.registration}>Registro: {person.registration}</Text> : null}</Card>) : null}
    </Screen>
  );
}
const styles = StyleSheet.create({ intro: { color: colors.muted, fontSize: 15, lineHeight: 22 }, center: { textAlign: 'center', color: colors.muted }, title: { color: colors.graphite, fontSize: 18, fontWeight: '800' }, detail: { color: colors.muted }, registration: { color: colors.graphite, fontWeight: '700' } });
