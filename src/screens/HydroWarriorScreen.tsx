import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Switch,
} from 'react-native';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../theme';

export const HydroWarriorScreen = () => {
  // --- CORE STATE ---
  const [currentWater, setCurrentWater] = useState(0);
  const [goal, setGoal] = useState(3200);
  const [isConfigVisible, setIsConfigVisible] = useState(false);

  // --- REMINDER SETTINGS ---
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [frequency, setFrequency] = useState('60');
  const [startTime, setStartTime] = useState('08:00');
  const [endTime, setEndTime] = useState('22:00');

  // --- PRESETS ---
  const [presets, setPresets] = useState([
    { id: 1, label: 'Cup', amount: 250, icon: 'cup-water' },
    { id: 2, label: 'Bottle', amount: 500, icon: 'bottle-wine-outline' },
    { id: 3, label: 'Flask', amount: 1000, icon: 'bottle-tonic-outline' },
  ]);

  const [activeTip, setActiveTip] = useState("");
  const hydrationTips = [
    "Drinking water immediately after waking up increases metabolic rate by 24%.",
    "Fatigue is often the first sign of dehydration. Drink 250ml to regain focus.",
    "Pair caffeine with equal parts water to maintain steady neural hydration.",
    "Cold water is absorbed faster, but room temperature water is gentler on digestion.",
    "Optimal hydration can improve physical endurance by up to 15%."
  ];

  useEffect(() => {
    setActiveTip(hydrationTips[Math.floor(Math.random() * hydrationTips.length)]);
  }, []);

  const progress = Math.min((currentWater / goal) * 100, 100);

  const handleAddWater = (amount: number) => {
    setCurrentWater((prev) => Math.min(prev + amount, goal + 1000));
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 1. Performance Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Hydration</Text>
            <Text style={styles.headerSub}>Focus & Performance Tracking</Text>
          </View>
          <TouchableOpacity style={styles.configBtn} onPress={() => setIsConfigVisible(true)}>
            <Feather name="settings" size={20} color={theme.colors.lightText} />
          </TouchableOpacity>
        </View>

        {/* 2. Main Metric Card */}
        <View style={styles.metricCard}>
          <View style={styles.metricHeader}>
            <Text style={styles.metricLabel}>Daily Optimization</Text>
            <View style={[styles.statusBadge, { backgroundColor: remindersEnabled ? '#E0F2FE' : '#F1F5F9' }]}>
              <MaterialCommunityIcons 
                name={remindersEnabled ? "bell-ring-outline" : "bell-off-outline"} 
                size={14} 
                color={remindersEnabled ? theme.colors.primary : theme.colors.lightText} 
              />
              <Text style={[styles.statusText, { color: remindersEnabled ? theme.colors.primary : theme.colors.lightText }]}>
                {remindersEnabled ? 'Active Alerts' : 'Muted'}
              </Text>
            </View>
          </View>

          <Text style={styles.mainValue}>
            {currentWater}
            <Text style={styles.unitText}>ml</Text>
          </Text>

          <View style={styles.progressContainer}>
            <View style={styles.barBackground}>
              <View style={[styles.barFill, { width: `${progress}%` }]} />
            </View>
            <View style={styles.progressLabels}>
              <Text style={styles.progressSubText}>{Math.round(progress)}% of daily target</Text>
              <Text style={styles.progressSubText}>{goal}ml goal</Text>
            </View>
          </View>

          {/* Clean Performance Metrics */}
          <View style={styles.dataRow}>
            <View style={styles.dataPoint}>
              <Text style={styles.dataLabel}>Window</Text>
              <Text style={styles.dataValue}>{startTime} - {endTime}</Text>
            </View>
            <View style={styles.vDivider} />
            <View style={styles.dataPoint}>
              <Text style={styles.dataLabel}>Frequency</Text>
              <Text style={styles.dataValue}>{frequency}m</Text>
            </View>
            <View style={styles.vDivider} />
            <View style={styles.dataPoint}>
              <Text style={styles.dataLabel}>Remaining</Text>
              <Text style={styles.dataValue}>{Math.max(0, goal - currentWater)}ml</Text>
            </View>
          </View>
        </View>

        {/* 3. Preset Interaction Grid */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Quick Log</Text>
        </View>

        <View style={styles.grid}>
          {presets.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.presetCard}
              onPress={() => handleAddWater(item.amount)}
            >
              <View style={styles.iconCircle}>
                <MaterialCommunityIcons name={item.icon as any} size={26} color={theme.colors.primary} />
              </View>
              <Text style={styles.presetLabel}>{item.label}</Text>
              <Text style={styles.presetAmount}>{item.amount}ml</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.tipCard}>
          <View style={styles.tipHeader}>
            <MaterialCommunityIcons name="lightbulb-on-outline" size={18} color="#F59E0B" />
            <Text style={styles.tipTitle}>Performance Tip</Text>
          </View>
          <Text style={styles.tipBody}>{activeTip}</Text>
        </View>
      </ScrollView>

      {/* --- CONFIGURATION MODAL --- */}
      <Modal visible={isConfigVisible} animationType="slide" transparent={true}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Performance Settings</Text>
              <TouchableOpacity onPress={() => setIsConfigVisible(false)}>
                <Ionicons name="close-outline" size={28} color={theme.colors.text} />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {/* Daily Target */}
              <Text style={styles.inputGroupLabel}>Daily Target Volume</Text>
              <View style={styles.inputContainer}>
                <TextInput
                  style={styles.mainInput}
                  keyboardType="numeric"
                  value={goal.toString()}
                  onChangeText={(v) => setGoal(parseInt(v) || 0)}
                />
                <Text style={styles.inputUnit}>ml</Text>
              </View>

              {/* Custom Reminders */}
              <View style={styles.switchRow}>
                <Text style={styles.inputGroupLabel}>Smart Reminders</Text>
                <Switch 
                  value={remindersEnabled} 
                  onValueChange={setRemindersEnabled}
                  trackColor={{ false: '#CBD5E1', true: theme.colors.primary }}
                />
              </View>
              
              <View style={styles.timeSettingsRow}>
                <View style={{ flex: 1, marginRight: 10 }}>
                  <Text style={styles.smallLabel}>Start Time</Text>
                  <TextInput style={styles.timeInput} value={startTime} onChangeText={setStartTime} placeholder="08:00" />
                </View>
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={styles.smallLabel}>End Time</Text>
                  <TextInput style={styles.timeInput} value={endTime} onChangeText={setEndTime} placeholder="22:00" />
                </View>
              </View>

              <Text style={styles.smallLabel}>Interval (Minutes)</Text>
              <TextInput style={[styles.timeInput, { width: '100%', marginBottom: 20 }]} value={frequency} onChangeText={setFrequency} keyboardType="numeric" />

              {/* Preset Calibration */}
              <Text style={styles.inputGroupLabel}>Vessel Calibration</Text>
              {presets.map((preset) => (
                <View key={preset.id} style={styles.presetEditRow}>
                  <Text style={styles.presetNameLabel}>{preset.label}</Text>
                  <TextInput
                    style={styles.smallInput}
                    keyboardType="numeric"
                    defaultValue={preset.amount.toString()}
                    onChangeText={(val) => {
                       const newPresets = [...presets];
                       newPresets[preset.id-1].amount = parseInt(val) || 0;
                       setPresets(newPresets);
                    }}
                  />
                  <Text style={styles.smallUnit}>ml</Text>
                </View>
              ))}

              <TouchableOpacity style={styles.saveBtn} onPress={() => setIsConfigVisible(false)}>
                <Text style={styles.saveBtnText}>Update Performance Profile</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 60, marginBottom: 24 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: theme.colors.text },
  headerSub: { fontSize: 14, color: theme.colors.lightText, fontWeight: '500' },
  configBtn: { padding: 10, backgroundColor: theme.colors.card, borderRadius: 12, borderWidth: 1, borderColor: theme.colors.border },
  
  metricCard: { backgroundColor: theme.colors.card, marginHorizontal: 20, borderRadius: 24, padding: 24, borderWidth: 1, borderColor: theme.colors.border },
  metricHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  metricLabel: { fontSize: 11, fontWeight: '700', color: theme.colors.lightText, textTransform: 'uppercase', letterSpacing: 1 },
  statusBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, gap: 5 },
  statusText: { fontSize: 11, fontWeight: '700' },
  mainValue: { fontSize: 48, fontWeight: '800', color: theme.colors.text, marginBottom: 15 },
  unitText: { fontSize: 20, color: theme.colors.lightText, fontWeight: '500' },
  
  progressContainer: { marginBottom: 24 },
  barBackground: { height: 10, backgroundColor: theme.colors.background, borderRadius: 5, overflow: 'hidden' },
  barFill: { height: '100%', backgroundColor: theme.colors.primary },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  progressSubText: { fontSize: 12, color: theme.colors.lightText, fontWeight: '600' },
  
  dataRow: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: theme.colors.border, paddingTop: 20 },
  dataPoint: { flex: 1, alignItems: 'center' },
  vDivider: { width: 1, backgroundColor: theme.colors.border, marginHorizontal: 5 },
  dataLabel: { fontSize: 10, color: theme.colors.lightText, fontWeight: '700', textTransform: 'uppercase', marginBottom: 4 },
  dataValue: { fontSize: 15, fontWeight: '700', color: theme.colors.text },
  
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 24, marginTop: 32, marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: theme.colors.text },
  editLink: { color: theme.colors.primary, fontWeight: '700', fontSize: 14 },
  grid: { flexDirection: 'row', paddingHorizontal: 20, gap: 12 },
  presetCard: { flex: 1, backgroundColor: theme.colors.card, borderRadius: 20, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
  iconCircle: { width: 52, height: 52, borderRadius: 26, backgroundColor: theme.colors.background, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  presetLabel: { fontSize: 12, color: theme.colors.lightText, fontWeight: '700' },
  presetAmount: { fontSize: 16, fontWeight: '800', color: theme.colors.text },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(15, 23, 42, 0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: theme.colors.white, borderTopLeftRadius: 32, borderTopRightRadius: 32, padding: 24, maxHeight: '90%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTitle: { fontSize: 22, fontWeight: '800', color: theme.colors.text },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  inputGroupLabel: { fontSize: 12, fontWeight: '700', color: theme.colors.lightText, textTransform: 'uppercase' },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: theme.colors.background, borderRadius: 16, paddingHorizontal: 16, height: 56, marginTop: 10, marginBottom: 20 },
  mainInput: { flex: 1, fontSize: 18, fontWeight: '700', color: theme.colors.text },
  inputUnit: { fontSize: 16, fontWeight: '600', color: theme.colors.lightText },
  timeSettingsRow: { flexDirection: 'row', marginBottom: 15 },
  smallLabel: { fontSize: 12, fontWeight: '700', color: theme.colors.lightText, marginBottom: 5 },
  timeInput: { backgroundColor: theme.colors.background, height: 50, borderRadius: 12, paddingHorizontal: 15, fontSize: 15, fontWeight: '600', color: theme.colors.text },
  presetEditRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, backgroundColor: theme.colors.background, padding: 12, borderRadius: 12 },
  presetNameLabel: { flex: 1, fontSize: 14, fontWeight: '700', color: theme.colors.text },
  smallInput: { width: 60, textAlign: 'right', fontSize: 14, fontWeight: '700', color: theme.colors.primary },
  smallUnit: { fontSize: 12, color: theme.colors.lightText, marginLeft: 4, fontWeight: '600' },
  saveBtn: { backgroundColor: theme.colors.black, height: 56, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  saveBtnText: { color: theme.colors.white, fontSize: 16, fontWeight: '800' },
  tipCard: {
    backgroundColor: '#FFFBEB', // Subtle Amber tint
    marginHorizontal: 20,
    marginTop: 20,
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#FEF3C7',
  },
  tipHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6, gap: 8 },
  tipTitle: { fontSize: 13, fontWeight: '800', color: '#B45309', textTransform: 'uppercase', letterSpacing: 0.5 },
  tipBody: { fontSize: 13, color: '#92400E', fontWeight: '500', lineHeight: 18 },
});