import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { theme } from '../theme';

interface TaskCardProps {
  task: string;
  category: string;
  time: string;
  isCompleted: boolean;
  priority: 'low' | 'medium' | 'high';
}

const TaskCard = ({ task, category, time, isCompleted, priority }: TaskCardProps) => {
  
  const getPriorityColor = () => {
    if (isCompleted) return '#D1D5DB';
    switch (priority) {
      case 'low': return theme.colors.green;
      case 'medium': return theme.colors.yellow;
      case 'high': return theme.colors.primary;
      default: return theme.colors.white;
    }
  };

  const activeColor = getPriorityColor();

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        styles.card, 
        isCompleted && styles.completedCard,
        { 
          shadowColor: activeColor, 
          borderColor: isCompleted ? '#E5E7EB' : activeColor 
        }
      ]}
    >
      <View style={[styles.accentBar, { backgroundColor: activeColor }]} />

      <View style={styles.container}>
        <View style={styles.contentSection}>
          <Text style={styles.category}>{category}</Text>
          <Text style={[styles.taskTitle, isCompleted && styles.completedText]}>
            {task}
          </Text>
          
          <View style={styles.footer}>
            <MaterialCommunityIcons 
              name="clock-outline" 
              size={14} 
              color={isCompleted ? '#9CA3AF' : activeColor} 
            />
            <Text style={[styles.time, isCompleted && styles.completedText]}>{time}</Text>
          </View>
        </View>

        <View style={[
          styles.checkCircle, 
          isCompleted 
            ? { backgroundColor: activeColor } 
            : { borderColor: activeColor, borderWidth: 2 }
        ]}>
          {isCompleted && <MaterialCommunityIcons name="check" size={20} color="white" />}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.background,
    marginVertical: 4,
    borderRadius: 8,
    flexDirection: 'row',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    overflow: 'hidden',
    borderWidth: 0.5
  },
  completedCard: {
    backgroundColor: '#F9FAFB',
    elevation: 0,
    shadowOpacity: 0,
  },
  accentBar: {
    width: 6,
    height: '100%',
  },
  container: {
    flex: 1,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contentSection: {
    flex: 1,
    paddingRight: 10,
  },
  category: {
    fontSize: 10,
    fontWeight: '800',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    lineHeight: 22,
  },
  completedText: {
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  time: {
    fontSize: 12,
    color: '#6B7280',
    marginLeft: 4,
  },
  checkCircle: {
    width: 32,
    height: 32,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default TaskCard;