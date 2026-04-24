import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  TextInput, 
  Dimensions 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

const TRANSACTIONS = [
  { id: '1', title: 'Apple Music', category: 'Subscription', expense: 10.99, income: 0, date: 'Today', icon: 'logo-apple' },
  { id: '2', title: 'Freelance Pay', category: 'Income', expense: 0, income: 2400.00, date: 'Today', icon: 'cash-outline' },
  { id: '3', title: 'Whole Foods', category: 'Groceries', expense: 0, income: 84.20, date: 'Yesterday', icon: 'leaf-outline' },
  { id: '4', title: 'Gas Station', category: 'Transport', expense: 55.00, income: 0, date: '12 Apr', icon: 'speedometer-outline' },
  { id: '1', title: 'Apple Music', category: 'Subscription', expense: 10.99, income: 0, date: 'Today', icon: 'logo-apple' },
  { id: '2', title: 'Freelance Pay', category: 'Income', expense: 0, income: 2400.00, date: 'Today', icon: 'cash-outline' },
  { id: '3', title: 'Whole Foods', category: 'Groceries', expense: 0, income: 84.20, date: 'Yesterday', icon: 'leaf-outline' },
  { id: '4', title: 'Gas Station', category: 'Transport', expense: 55.00, income: 0, date: '12 Apr', icon: 'speedometer-outline' },
  { id: '1', title: 'Apple Music', category: 'Subscription', expense: 10.99, income: 0, date: 'Today', icon: 'logo-apple' },
  { id: '2', title: 'Freelance Pay', category: 'Income', expense: 0, income: 2400.00, date: 'Today', icon: 'cash-outline' },
  { id: '3', title: 'Whole Foods', category: 'Groceries', expense: 0, income: 84.20, date: 'Yesterday', icon: 'leaf-outline' },
  { id: '4', title: 'Gas Station', category: 'Transport', expense: 55.00, income: 0, date: '12 Apr', icon: 'speedometer-outline' },
];

export const TransactionScreen = () => {
  const [search, setSearch] = useState('');

  const renderItem = ({ item }: any) => {
    const isNegative = item.expense || item.income < 0;
    
    return (
      <View style={styles.card}>
        <View style={styles.iconBox}>
          <Ionicons name={item.icon} size={22} color={theme.colors.primary} />
        </View>
        <View style={styles.details}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.category}>{item.category}</Text>
        </View>
        <Text style={[styles.amount, { color: isNegative ? theme.colors.error : theme.colors.darkGreen }]}>
          {isNegative ? `- $${Math.abs(item.expense)}` : `+ $${item.income}`}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Dynamic Header Section */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Transactions</Text>
        
        <View style={styles.actionRow}>
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={18} color={theme.colors.lightText} style={styles.searchIcon} />
            <TextInput 
              style={styles.searchInput}
              placeholder="Search..."
              placeholderTextColor={theme.colors.lightText}
              value={search}
              onChangeText={setSearch}
            />
          </View>
          
          <TouchableOpacity style={styles.addButton} activeOpacity={0.8}>
            <Ionicons name="calendar" size={22} color={theme.colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={TRANSACTIONS}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listPadding}
        renderItem={({ item, index }) => (
          <View>
            {(index === 0 || TRANSACTIONS[index-1].date !== item.date) && (
              <Text style={styles.dateLabel}>{item.date}</Text>
            )}
            {renderItem({ item })}
          </View>
        )}
      />

      <TouchableOpacity style={{backgroundColor: theme.colors.primary, padding: 24, justifyContent: 'center', alignItems: 'center'}}>
        <Text style={{color: theme.colors.white, fontWeight: '900', fontSize: 16}}>Add New Transaction</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: theme.colors.background,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '800',
    color: theme.colors.text,
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadii.md,
    paddingHorizontal: 12,
    height: 50,
    borderWidth: theme.borders.normal,
    borderColor: theme.colors.border,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: '500',
  },
  addButton: {
    backgroundColor: theme.colors.primary,
    width: 48,
    height: 48,
    borderRadius: theme.borderRadii.md,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  listPadding: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  dateLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.lightText,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 20,
    marginBottom: 12,
    marginLeft: 4,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadii.md,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 1,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: theme.borderRadii.md,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  details: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
  },
  category: {
    fontSize: 13,
    color: theme.colors.lightText,
    fontWeight: '500',
    marginTop: 1,
  },
  amount: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
});