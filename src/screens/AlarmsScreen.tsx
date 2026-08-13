import { useState } from 'react';
import { StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { Screen } from '../components/Screen';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import type { MedicationAlarm } from '../types/domain';
import { colors, radius, spacing } from '../theme/tokens';

export function AlarmsScreen() {
  const [alarms, setAlarms] = useState<MedicationAlarm[]>([]);
  const [medication, setMedication] = useState('');
  const [time, setTime] = useState('');
  function add() { if (!medication.trim() || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return; setAlarms((list) => [...list, { id: String(Date.now()), medication: medication.trim(), time, enabled: true }]); setMedication(''); setTime(''); }
  function toggle(id: string) { setAlarms((list) => list.map((alarm) => alarm.id === id ? { ...alarm, enabled: !alarm.enabled } : alarm)); }
  return (
    <Screen eyebrow="Medicamentos" title="Alarmes diários">
      <Card>
        <Text style={styles.title}>Adicionar lembrete</Text>
        <TextInput accessibilityLabel="Nome do medicamento" placeholder="Nome do medicamento" placeholderTextColor={colors.muted} value={medication} onChangeText={setMedication} style={styles.input} />
        <TextInput accessibilityLabel="Horário" keyboardType="numbers-and-punctuation" maxLength={5} placeholder="Horário (ex.: 08:30)" placeholderTextColor={colors.muted} value={time} onChangeText={setTime} style={styles.input} />
        <PrimaryButton label="Adicionar alarme" onPress={add} disabled={!medication.trim() || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)} />
      </Card>
      {alarms.length === 0 ? <Card><Text style={styles.title}>Nenhum alarme cadastrado</Text><Text style={styles.body}>Adicione um horário para começar. As notificações do aparelho serão conectadas na próxima etapa.</Text></Card> : alarms.map((alarm) => <Card key={alarm.id}><View style={styles.row}><View><Text style={styles.time}>{alarm.time}</Text><Text style={styles.body}>{alarm.medication}</Text></View><Switch accessibilityLabel={`${alarm.enabled ? 'Desativar' : 'Ativar'} ${alarm.medication}`} value={alarm.enabled} onValueChange={() => toggle(alarm.id)} trackColor={{ false: colors.border, true: colors.brand }} thumbColor={colors.surface} /></View></Card>)}
      <Text style={styles.disclaimer}>Lembretes ajudam na rotina, mas não substituem orientação médica. Não altere doses ou horários sem falar com o profissional responsável.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.graphite, fontSize: 18, fontWeight: '800' },
  input: { minHeight: 48, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.background, borderRadius: radius.sm, paddingHorizontal: spacing.md, color: colors.graphite, fontSize: 15 },
  body: { color: colors.muted, fontSize: 15, lineHeight: 22 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  time: { color: colors.graphite, fontSize: 24, fontWeight: '800' },
  disclaimer: { color: colors.muted, fontSize: 12, lineHeight: 18 },
});
