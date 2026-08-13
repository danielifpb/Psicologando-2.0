import type { ComponentProps } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { AppRoute } from '../types/navigation';
import { colors, radius, spacing } from '../theme/tokens';

type IconName = ComponentProps<typeof Ionicons>['name'];
const items: { route: AppRoute; label: string; icon: IconName }[] = [
  { route: 'home', label: 'Início', icon: 'home-outline' },
  { route: 'diary', label: 'Diário das Emoções', icon: 'book-outline' },
  { route: 'alarms', label: 'Alarmes', icon: 'notifications-outline' },
  { route: 'support', label: 'Materiais de Apoio', icon: 'library-outline' },
  { route: 'professionals', label: 'Profissionais', icon: 'people-outline' },
];

export function AppDrawer({ visible, activeRoute, onClose, onNavigate }: { visible: boolean; activeRoute: AppRoute; onClose: () => void; onNavigate: (route: AppRoute) => void }) {
  return (
    <Modal visible={visible} transparent animationType="slide" statusBarTranslucent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View accessibilityViewIsModal style={styles.drawer}>
          <View style={styles.drawerHeader}>
            <Text style={styles.title}>Menu</Text>
            <Pressable accessibilityRole="button" accessibilityLabel="Fechar menu" hitSlop={10} onPress={onClose}><Ionicons name="close-outline" size={30} color={colors.graphite} /></Pressable>
          </View>
          {items.map((item) => {
            const active = item.route === activeRoute;
            return <Pressable accessibilityRole="button" accessibilityState={{ selected: active }} key={item.route} onPress={() => onNavigate(item.route)} style={[styles.item, active && styles.itemActive]}><Ionicons name={item.icon} size={23} color={colors.graphite} /><Text style={styles.label}>{item.label}</Text></Pressable>;
          })}
          <View style={styles.message}><Ionicons name="heart" size={52} color="rgba(32,33,36,0.12)" /><Text style={styles.messageText}>Cuidar de você é transformar o hoje e fortalecer o amanhã.</Text></View>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Fechar menu" onPress={onClose} style={styles.dismiss} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, flexDirection: 'row', backgroundColor: 'rgba(0,0,0,0.38)' },
  drawer: { width: '82%', maxWidth: 360, backgroundColor: colors.brand, paddingTop: 54, paddingHorizontal: spacing.lg, paddingBottom: spacing.xl, gap: spacing.sm },
  dismiss: { flex: 1 },
  drawerHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: spacing.lg },
  title: { color: colors.graphite, fontSize: 26, fontWeight: '800' },
  item: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingHorizontal: spacing.md, borderRadius: radius.md },
  itemActive: { backgroundColor: 'rgba(255,255,255,0.42)' },
  label: { color: colors.graphite, fontSize: 16, fontWeight: '700' },
  message: { flex: 1, justifyContent: 'flex-end', alignItems: 'center', gap: spacing.sm },
  messageText: { color: colors.graphite, textAlign: 'center', lineHeight: 20, maxWidth: 220 },
});
