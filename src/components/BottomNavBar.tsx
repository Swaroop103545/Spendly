import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { theme } from '../theme';

interface BottomNavBarProps {
  onAdd: () => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ onAdd }) => {
  return (
    <View style={styles.container}>
      <View style={styles.navBar}>
        <TouchableOpacity style={styles.activeTab}>
          <Feather name="home" size={24} color={theme.colors.border} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.tab}>
          <Feather name="award" size={24} color={theme.colors.border} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.tab}>
          <Feather name="hexagon" size={24} color={theme.colors.border} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navBar: {
    flexDirection: 'row',
    backgroundColor: theme.colors.card,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: theme.colors.border,
    paddingHorizontal: 5,
    height: 60,
    alignItems: 'center',
    flex: 1,
    marginRight: 15,
  },
  activeTab: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tab: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fab: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.primary,
    borderWidth: 2,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
