import React from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { theme } from '../theme';

export const AddHabit = () => {
  const navigation = useNavigation();

  // Selected states
  const [color, setColor] = React.useState(0);
  const [illustration, setIllustration] = React.useState(0);
  const [schedule, setSchedule] = React.useState('Daily');

  const swatches = [theme.colors.yellow, theme.colors.primary, theme.colors.green];
  const illustrations = [
    require('../../assets/habit1.png'),
    require('../../assets/habit2.png'),
    require('../../assets/habit3.png'),
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>New Habit</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Input: Name */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Name</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Enter your habit name" 
            placeholderTextColor={theme.colors.lightText}
          />
        </View>

        {/* Input: Details */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Details</Text>
          <TextInput 
            style={[styles.input, styles.textArea]} 
            placeholder="Details (Optional)" 
            placeholderTextColor={theme.colors.lightText}
            multiline
          />
        </View>

        {/* Input: Repetition schedule */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Repetition schedule</Text>
          <TouchableOpacity style={styles.dropdown}>
            <Text style={styles.dropdownText}>{schedule}</Text>
            <Feather name="chevron-down" size={20} color={theme.colors.text} />
          </TouchableOpacity>
        </View>

        {/* Color Selection */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Color selection</Text>
          <Text style={styles.subtext}>Choose the color that will represent your card.</Text>
          <View style={styles.selectionRow}>
            {swatches.map((swatch, idx) => (
              <TouchableOpacity 
                key={idx} 
                style={[
                  styles.swatch, 
                  { backgroundColor: swatch },
                  color === idx && styles.selectedRing
                ]}
                onPress={() => setColor(idx)}
              />
            ))}
            <TouchableOpacity style={styles.moreButton}>
              <Text style={styles.moreDots}>°°°</Text>
              <Text style={styles.moreText}>More</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Illustration Selection */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Illustration selection</Text>
          <Text style={styles.subtext}>Select an image to represent your habit.</Text>
          <View style={styles.selectionRow}>
            {illustrations.map((src, idx) => (
              <TouchableOpacity 
                key={idx} 
                style={[
                  styles.illustrationBtn, 
                  illustration === idx && styles.selectedRing
                ]}
                onPress={() => setIllustration(idx)}
              >
                <Image source={src} style={styles.illustrationImg} resizeMode="contain" />
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.moreButton}>
              <Text style={styles.moreDots}>°°°</Text>
              <Text style={styles.moreText}>More</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Footer Add Button */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.addButton} onPress={() => navigation.goBack()}>
          <Text style={styles.addButtonText}>Add New Habit</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
    marginRight: 34, // to balance the back button
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: 8,
  },
  subtext: {
    fontSize: 12,
    color: theme.colors.lightText,
    marginBottom: 10,
  },
  input: {
    backgroundColor: theme.colors.white,
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    color: theme.colors.text,
  },
  textArea: {
    height: 60,
    textAlignVertical: 'top',
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.white,
    borderWidth: 2,
    borderColor: theme.colors.border,
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  dropdownText: {
    fontSize: 16,
    color: theme.colors.text,
  },
  selectionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  swatch: {
    width: 65,
    height: 65,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: theme.colors.border,
  },
  selectedRing: {
    borderWidth: 3,
    borderColor: theme.colors.black,
    borderStyle: 'dashed', // Brutalism detail! Although in the design it's solid, the design doesn't show selected state explicitly for both. But let's just make border thicker. Actually let's just use solid.
  },
  moreButton: {
    width: 65,
    height: 65,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  moreDots: {
    fontSize: 18,
    fontWeight: 'bold',
    lineHeight: 18,
  },
  moreText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  illustrationBtn: {
    width: 65,
    height: 65,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.card,
    justifyContent: 'center',
    alignItems: 'center',
  },
  illustrationImg: {
    width: 50,
    height: 50,
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  addButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: theme.colors.border,
    paddingVertical: 18,
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
});
