import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import type { AppRoute } from '../types/navigation';
import { colors, spacing } from '../theme/tokens';
type IconName = ComponentProps<typeof Ionicons>['name'];
const items: { route: AppRoute; icon: IconName; activeIcon: IconName; label: string }[] = [
  { route: 'home', icon: 'home-outline', activeIcon: 'home', label: 'Início' }, { route: 'diary', icon: 'book-outline', activeIcon: 'book', label: 'Diário' },
  { route: 'alarms', icon: 'notifications-outline', activeIcon: 'notifications', label: 'Alarmes' }, { route: 'support', icon: 'library-outline', activeIcon: 'library', label: 'Apoio' },
  { route: 'professionals', icon: 'person-outline', activeIcon: 'person', label: 'Profissionais' },
];
export function BottomNavigation({ activeRoute, onChange }: { activeRoute: AppRoute; onChange: (route: AppRoute) => void }) {
  return <View accessibilityRole="tablist" style={styles.container}>{items.map((item) => { const active = item.route === activeRoute; return <Pressable key={item.route} accessibilityRole="tab" accessibilityState={{ selected: active }} accessibilityLabel={item.label} onPress={() => onChange(item.route)} style={styles.item}><Ionicons name={active ? item.activeIcon : item.icon} size={21} color={active ? colors.graphite : colors.muted} /><Text numberOfLines={1} style={[styles.label, active && styles.active]}>{item.label}</Text></Pressable>; })}</View>;
}
const styles = StyleSheet.create({ container: { flexDirection: 'row', backgroundColor: colors.surface, borderTopColor: colors.border, borderTopWidth: 1, paddingHorizontal: spacing.xs, paddingTop: spacing.sm, paddingBottom: spacing.sm }, item: { flex: 1, alignItems: 'center', gap: 2, minHeight: 50 }, label: { color: colors.muted, fontSize: 10, fontWeight: '700' }, active: { color: colors.graphite } });
