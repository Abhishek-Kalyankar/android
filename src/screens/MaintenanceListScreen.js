import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import TacticalCard from '../components/TacticalCard';
import TacticalButton from '../components/TacticalButton';
import api from '../api/axios';
import theme from '../theme';

const MaintenanceListScreen = ({ navigation }) => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMaintenance = async () => {
    try {
      setLoading(true);
      const response = await api.get('/cc_assets/maintenance/');
      setRecords(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMaintenance();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <TacticalButton
        title="➕ Create New Maintenance"
        onPress={() => navigation.navigate('CreateMaintenance')}
        style={{ marginBottom: theme.spacing.md }}
      />

      {loading ? (
        <ActivityIndicator size="large" color={theme.colors.primary} />
      ) : records.length === 0 ? (
        <Text style={styles.emptyText}>No maintenance records found.</Text>
      ) : (
        records.map((item, index) => (
          <TacticalCard key={index}>
            <Text style={styles.assetName}>Asset: {item.asset_name}</Text>
            <Text>Performed By: {item.performed_by}</Text>
            <Text>Date: {item.maintenance_date}</Text>
            <Text>Type: {item.maintenance_type}</Text>
            <Text>Status: {item.status}</Text>
          </TacticalCard>
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
  },
  assetName: {
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  emptyText: {
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
  },
});

export default MaintenanceListScreen;
