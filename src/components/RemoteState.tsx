import { StyleSheet, Text, View } from 'react-native';
import { Card } from './Card';
import { PrimaryButton } from './PrimaryButton';
import { colors, spacing } from '../theme/tokens';

export function RemoteState({ title, message, onRetry }: { title: string; message: string; onRetry?: () => void }) {
  return (
    <Card>
      <View accessibilityRole="alert" style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.message}>{message}</Text>
      </View>
      {onRetry ? <PrimaryButton label="Tentar novamente" onPress={onRetry} /> : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  content: { gap: spacing.xs },
  title: { color: colors.graphite, fontSize: 18, fontWeight: '800' },
  message: { color: colors.muted, fontSize: 15, lineHeight: 22 },
});
