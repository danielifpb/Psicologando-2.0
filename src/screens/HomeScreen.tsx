import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import type { AppRoute } from '../types/navigation';
import { colors, radius, spacing } from '../theme/tokens';

type IconName = ComponentProps<typeof Ionicons>['name'];
const shortcuts: { icon: IconName; title: string; route: AppRoute }[] = [
  { icon: 'book-outline', title: 'Diário das\nEmoções', route: 'diary' },
  { icon: 'notifications-outline', title: 'Alarmes', route: 'alarms' },
  { icon: 'library-outline', title: 'Materiais\nde Apoio', route: 'support' },
  { icon: 'people-outline', title: 'Profissionais', route: 'professionals' },
];
const moods = [
  { expression: 'happy', label: 'Feliz', color: '#FFD424' },
  { expression: 'sad', label: 'Triste', color: '#A8D4EA' },
  { expression: 'calm', label: 'Calmo(a)', color: '#A9CF78' },
  { expression: 'anxious', label: 'Ansioso(a)', color: '#C9B8DD' },
];

function EmotionFace({ expression, color }: { expression: string; color: string }) {
  const calm = expression === 'calm';
  const sad = expression === 'sad' || expression === 'anxious';
  return (
    <View style={[styles.face, { backgroundColor: color }]}>
      <View style={styles.eyes}><View style={[styles.eye, calm && styles.closedEye]} /><View style={[styles.eye, calm && styles.closedEye]} /></View>
      {expression === 'anxious' ? <View style={styles.worryBrow} /> : null}
      <View style={[styles.mouth, sad ? styles.sadMouth : styles.happyMouth]} />
    </View>
  );
}

export function HomeScreen({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  return (
    <Screen title="Olá! 👋">
      <Text style={styles.welcome}>Que bom ter você por aqui!</Text>
      <View style={styles.summary}>
        <View style={styles.summaryTop}><Text style={styles.summaryTitle}>Resumo do dia</Text><Ionicons name="heart" size={16} color={colors.surface} /></View>
        <View style={styles.metrics}>
          <View style={styles.metric}><Text style={styles.metricNumber}>0</Text><Text style={styles.metricLabel}>Registros</Text></View><View style={styles.divider} />
          <View style={styles.metric}><Text style={styles.metricNumber}>0</Text><Text style={styles.metricLabel}>Alarmes</Text></View><View style={styles.divider} />
          <View style={styles.metric}><Text style={styles.metricNumber}>—</Text><Text style={styles.metricLabel}>Autocuidado</Text></View>
        </View>
      </View>
      <Text style={styles.sectionTitle}>Acessos rápidos</Text>
      <View style={styles.grid}>{shortcuts.map((item) => <Pressable accessibilityRole="button" accessibilityLabel={item.title.replace('\n', ' ')} key={item.route} onPress={() => onNavigate(item.route)} style={({ pressed }) => [styles.shortcut, pressed && styles.pressed]}><Ionicons name={item.icon} size={25} color={colors.graphite} /><Text style={styles.shortcutTitle}>{item.title}</Text></Pressable>)}</View>
      <View style={styles.checkIn}>
        <Text style={styles.checkInTitle}>Como você está{`\n`}se sentindo hoje?</Text><Text style={styles.checkInText}>Escolha uma opção e registre sua emoção</Text>
        <View style={styles.moods}>{moods.map((mood) => <Pressable accessibilityRole="button" accessibilityLabel={`Estou ${mood.label}`} accessibilityHint="Abre o Diário das Emoções" key={mood.label} onPress={() => onNavigate('diary')} style={({ pressed }) => [styles.mood, pressed && styles.pressed]}><EmotionFace expression={mood.expression} color={mood.color} /><Text style={styles.moodLabel}>{mood.label}</Text></Pressable>)}</View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  welcome: { color: colors.graphite, fontSize: 15, marginTop: -spacing.md }, summary: { backgroundColor: colors.brand, borderRadius: radius.md, padding: spacing.md, gap: spacing.sm },
  summaryTop: { flexDirection: 'row', justifyContent: 'space-between' }, summaryTitle: { color: colors.graphite, fontSize: 14, fontWeight: '700' },
  metrics: { flexDirection: 'row', alignItems: 'center' }, metric: { flex: 1, gap: 2 }, metricNumber: { color: colors.graphite, fontSize: 23, fontWeight: '800' }, metricLabel: { color: colors.graphite, fontSize: 11 },
  divider: { width: 1, height: 36, backgroundColor: 'rgba(32,33,36,0.16)', marginHorizontal: spacing.sm }, sectionTitle: { color: colors.graphite, fontSize: 17, fontWeight: '800' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, shortcut: { width: '48%', minHeight: 70, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, padding: spacing.md, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.sm },
  pressed: { opacity: 0.65 }, shortcutTitle: { flex: 1, color: colors.graphite, fontSize: 13, fontWeight: '700' }, checkIn: { backgroundColor: colors.brand, borderRadius: radius.md, padding: spacing.md, alignItems: 'center', gap: spacing.xs },
  checkInTitle: { color: colors.graphite, textAlign: 'center', fontSize: 20, lineHeight: 24, fontWeight: '800' }, checkInText: { color: colors.graphite, textAlign: 'center', fontSize: 13 },
  moods: { alignSelf: 'stretch', flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.sm }, mood: { minHeight: 62, alignItems: 'center', justifyContent: 'center', gap: 4, flex: 1 },
  face: { width: 42, height: 42, borderRadius: 21, borderWidth: 1, borderColor: 'rgba(32,33,36,0.55)', alignItems: 'center', justifyContent: 'center' }, eyes: { position: 'absolute', top: 12, flexDirection: 'row', gap: 10 }, eye: { width: 3, height: 5, borderRadius: 2, backgroundColor: colors.graphite }, closedEye: { width: 7, height: 2 },
  mouth: { position: 'absolute', width: 14, height: 7, bottom: 9, borderColor: colors.graphite }, happyMouth: { borderBottomWidth: 2, borderBottomLeftRadius: 9, borderBottomRightRadius: 9 }, sadMouth: { borderTopWidth: 2, borderTopLeftRadius: 9, borderTopRightRadius: 9 }, worryBrow: { position: 'absolute', top: 8, width: 21, height: 5, borderTopWidth: 1, borderColor: colors.graphite, transform: [{ rotate: '-7deg' }] }, moodLabel: { color: colors.graphite, fontSize: 10 },
});
