import { Image, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../theme/tokens';

export function AppHeader({ onMenuPress }: { onMenuPress: () => void }) {
  return (
    <View style={styles.header}>
      <Pressable accessibilityRole="button" accessibilityLabel="Abrir menu" accessibilityHint="Abre o menu lateral de navegação" hitSlop={10} onPress={onMenuPress} style={({ pressed }) => [styles.menuButton, pressed && styles.pressed]}>
        <Ionicons name="menu-outline" size={29} color={colors.graphite} />
      </Pressable>
      <View accessibilityLabel="Psicologando" pointerEvents="none" style={styles.brand}>
        <Image accessibilityIgnoresInvertColors resizeMode="contain" source={require('../../assets/brand/header-logo2.png')} style={styles.logo} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { minHeight: 68, paddingHorizontal: spacing.lg, flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.border },
  brand: { position: 'absolute', left: 72, right: 72, top: 8, bottom: 8, alignItems: 'center', justifyContent: 'center' },
  logo: { width: 156, height: 52 },
  menuButton: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', zIndex: 1 }, pressed: { opacity: 0.55 },
});
