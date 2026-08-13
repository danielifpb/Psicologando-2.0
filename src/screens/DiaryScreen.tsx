import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import type { DiaryEntry, Emotion } from '../types/domain';
import { colors, radius, spacing } from '../theme/tokens';

const emotions: Emotion[] = ['Tranquilo', 'Feliz', 'Ansioso', 'Triste', 'Irritado'];

export function DiaryScreen() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [reflection, setReflection] = useState('');
  const [music, setMusic] = useState('');
  const [emotion, setEmotion] = useState<Emotion>('Tranquilo');

  function save() {
    if (!title.trim() || !reflection.trim()) return;
    setEntries((current) => [{ id: String(Date.now()), title: title.trim(), reflection: reflection.trim(), music: music.trim() || undefined, emotion, date: new Date().toISOString() }, ...current]);
    setTitle(''); setReflection(''); setMusic(''); setEmotion('Tranquilo'); setEditing(false);
  }

  return (
    <Screen eyebrow="Diário das Emoções" title="Seus registros">
      {editing ? (
        <Card>
          <Text style={styles.formTitle}>Novo registro</Text>
          <TextInput accessibilityLabel="Título" placeholder="Dê um título a este momento" placeholderTextColor={colors.muted} value={title} onChangeText={setTitle} style={styles.input} />
          <Text style={styles.label}>Como você se sente?</Text>
          <View style={styles.chips}>{emotions.map((item) => <Pressable key={item} onPress={() => setEmotion(item)} style={[styles.chip, emotion === item && styles.chipActive]}><Text style={styles.chipText}>{item}</Text></Pressable>)}</View>
          <TextInput accessibilityLabel="Reflexão" multiline placeholder="O que aconteceu? O que você percebeu?" placeholderTextColor={colors.muted} value={reflection} onChangeText={setReflection} style={[styles.input, styles.multiline]} />
          <TextInput accessibilityLabel="Música" placeholder="Música deste momento (opcional)" placeholderTextColor={colors.muted} value={music} onChangeText={setMusic} style={styles.input} />
          <Text style={styles.helper}>Foto e vídeo fazem parte do modelo e serão ativados após a definição de privacidade e armazenamento.</Text>
          <PrimaryButton label="Salvar registro" onPress={save} disabled={!title.trim() || !reflection.trim()} />
          <Pressable onPress={() => setEditing(false)}><Text style={styles.cancel}>Cancelar</Text></Pressable>
        </Card>
      ) : <PrimaryButton label="Novo registro" onPress={() => setEditing(true)} />}
      {entries.length === 0 ? <Card><Text style={styles.emptyTitle}>Seu diário começa aqui</Text><Text style={styles.body}>Quando quiser, registre uma emoção e uma reflexão. Seus dados permanecem apenas nesta sessão nesta primeira base.</Text></Card> : entries.map((entry) => <Card key={entry.id}><View style={styles.row}><Text style={styles.formTitle}>{entry.title}</Text><Text style={styles.emotion}>{entry.emotion}</Text></View><Text style={styles.date}>{new Date(entry.date).toLocaleString('pt-BR')}</Text><Text style={styles.body}>{entry.reflection}</Text>{entry.music ? <Text style={styles.music}>♫ {entry.music}</Text> : null}</Card>)}
    </Screen>
  );
}

const styles = StyleSheet.create({
  formTitle: { color: colors.graphite, fontSize: 19, fontWeight: '800' },
  input: { minHeight: 48, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.background, borderRadius: radius.sm, paddingHorizontal: spacing.md, color: colors.graphite, fontSize: 15 },
  multiline: { minHeight: 110, paddingTop: spacing.md, textAlignVertical: 'top' },
  label: { color: colors.graphite, fontSize: 14, fontWeight: '700' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  chip: { borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 12 },
  chipActive: { backgroundColor: colors.brandSoft, borderColor: colors.brand },
  chipText: { color: colors.graphite, fontWeight: '600' },
  helper: { color: colors.muted, fontSize: 13, lineHeight: 19 },
  cancel: { textAlign: 'center', color: colors.muted, fontWeight: '700', padding: spacing.sm },
  emptyTitle: { color: colors.graphite, fontSize: 18, fontWeight: '800' },
  body: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  emotion: { color: colors.graphite, backgroundColor: colors.brandSoft, borderRadius: 999, paddingVertical: 5, paddingHorizontal: 10, fontWeight: '700' },
  date: { color: colors.muted, fontSize: 12 },
  music: { color: colors.graphite, fontWeight: '600' },
});
