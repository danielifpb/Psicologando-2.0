import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { BottomNavigation } from './src/components/BottomNavigation';
import { HomeScreen } from './src/screens/HomeScreen';
import { DiaryScreen } from './src/screens/DiaryScreen';
import { AlarmsScreen } from './src/screens/AlarmsScreen';
import { SupportScreen } from './src/screens/SupportScreen';
import { ProfessionalsScreen } from './src/screens/ProfessionalsScreen';
import { colors } from './src/theme/tokens';
import type { AppRoute } from './src/types/navigation';
import { AppHeader } from './src/components/AppHeader';
import { AppDrawer } from './src/components/AppDrawer';

export default function App() {
  const [route, setRoute] = useState<AppRoute>('home');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const content = {
    home: <HomeScreen onNavigate={setRoute} />,
    diary: <DiaryScreen />,
    alarms: <AlarmsScreen />,
    support: <SupportScreen />,
    professionals: <ProfessionalsScreen />,
  }[route];

  return (
    <SafeAreaProvider>
      <SafeAreaView edges={['top', 'bottom']} style={styles.safeArea}>
        <StatusBar style="dark" />
        <AppHeader onMenuPress={() => setDrawerOpen(true)} />
        <View style={styles.content}>{content}</View>
        <BottomNavigation activeRoute={route} onChange={setRoute} />
        <AppDrawer visible={drawerOpen} activeRoute={route} onClose={() => setDrawerOpen(false)} onNavigate={(nextRoute) => { setRoute(nextRoute); setDrawerOpen(false); }} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1 },
});
