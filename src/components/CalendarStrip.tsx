import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { theme } from '../theme';

const days = [
  { date: '19', day: 'Tue' },
  { date: '20', day: 'Wed' },
  { date: '21', day: 'Thu' },
  { date: '22', day: 'Fri', active: true },
  { date: '23', day: 'Sat' },
  { date: '24', day: 'Sun' },
  { date: '25', day: 'Mon' },
];

export const CalendarStrip = () => {
  return (
    <View>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={styles.container}
      >
        {days.map((item, index) => (
          <TouchableOpacity 
            key={index} 
            style={[styles.dayCard, item.active && styles.activeDayCard]}
          >
            <Text style={[styles.dateText, item.active && styles.activeText]}>{item.date}</Text>
            <Text style={[styles.dayText, item.active && styles.activeText]}>{item.day}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 25,
    gap: 4,

  },
  dayCard: {
    height: 70,
    width: 60,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 2, // Slight margin to prevent clipping
  },
  activeDayCard: {
    backgroundColor: theme.colors.primary,
  },
  dateText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  dayText: {
    fontSize: 14,
    color: theme.colors.text,
    marginTop: 2,
  },
  activeText: {
    color: theme.colors.white,
  },
});
