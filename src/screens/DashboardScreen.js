import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import TacticalCard from '../components/TacticalCard';
import TacticalButton from '../components/TacticalButton';
import theme from '../theme';

const DashboardScreen = ({ navigation }) => {
  // Placeholder metrics, replace with API data later
  const metrics = [
    { title: 'Total Inspections', value: 12, color: theme.colors.primary },
    { title: 'Total Maintenance', value: 5, color: theme.colors.warning },
    { title: 'Upcoming Inspections', value: 3, color: theme.colors.info },
    { title: 'Pending Maintenance', value: 2, color: theme.colors.danger },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: theme.spacing.xl }}>
      <Text style={styles.title}>DEFENCE DASHBOARD</Text>

      {metrics.map((item, index) => (
        <TacticalCard key={index} style={{ borderLeftColor: item.color, borderLeftWidth: 4 }}>
          <Text style={[styles.metricTitle, { color: item.color }]}>{item.title}</Text>
          <Text style={styles.metricValue}>{item.value}</Text>
        </TacticalCard>
      ))}

      <View style={styles.buttonGroup}>
        <TacticalButton
          title="📝 Inspections"
          onPress={() => navigation.navigate('Inspections')}
          style={styles.navButton}
        />
        <TacticalButton
          title="🛠 Maintenance"
          onPress={() => navigation.navigate('Maintenance')}
          style={styles.navButton}
        />
        <TacticalButton
          title="📷 Live Camera"
          onPress={() => navigation.navigate('Camera')}
          style={styles.navButton}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: 24,
    fontWeight: '700',
    marginBottom: theme.spacing.lg,
    textAlign: 'center',
  },
  metricTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: theme.spacing.xs,
  },
  metricValue: {
    fontSize: 22,
    fontWeight: '700',
    color: theme.colors.textPrimary,
  },
  buttonGroup: {
    marginTop: theme.spacing.xl,
    flexDirection: 'column',
  },
  navButton: {
    marginBottom: theme.spacing.md,
  },
});

export default DashboardScreen;
