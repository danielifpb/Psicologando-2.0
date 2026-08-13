import { useCallback } from 'react';
import { ActivityIndicator, StyleSheet, Text } from 'react-native';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { RemoteState } from '../components/RemoteState';
import { useRemoteResource } from '../hooks/useRemoteResource';
import { listSupportMaterials } from '../services/contentService';
import { colors } from '../theme/tokens';

export function SupportScreen() {
  const loader = useCallback((signal: AbortSignal) => listSupportMaterials(signal), []);
  const resource = useRemoteResource(loader);
  return (
    <Screen eyebrow="Conteúdo confiável" title="Materiais de apoio">
      <Text style={styles.intro}>Artigos, podcasts e conteúdos motivacionais serão selecionados de fontes oficiais ou parceiros aprovados.</Text>
      {resource.status === 'loading' ? <Card><ActivityIndicator accessibilityLabel="Carregando materiais" color={colors.graphite} /><Text style={styles.center}>Buscando materiais…</Text></Card> : null}
      {resource.status === 'error' ? <RemoteState title="Conteúdo indisponível" message={resource.message ?? 'Verifique sua conexão e tente novamente.'} onRetry={resource.retry} /> : null}
      {resource.status === 'empty' ? <RemoteState title="Nada por aqui ainda" message="Não encontramos materiais publicados para este momento." onRetry={resource.retry} /> : null}
      {resource.status === 'success' ? resource.data.map((item) => <Card key={item.id}><Text style={styles.kind}>{item.kind}</Text><Text style={styles.title}>{item.title}</Text><Text style={styles.source}>Fonte: {item.source}</Text></Card>) : null}
    </Screen>
  );
}
const styles = StyleSheet.create({ intro: { color: colors.muted, fontSize: 15, lineHeight: 22 }, center: { textAlign: 'center', color: colors.muted }, kind: { color: colors.muted, fontWeight: '700', textTransform: 'uppercase' }, title: { color: colors.graphite, fontSize: 18, fontWeight: '800' }, source: { color: colors.muted } });
