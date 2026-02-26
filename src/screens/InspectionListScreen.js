import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import api from '../api/axios';
import TacticalCard from '../components/TacticalCard';
import TacticalButton from '../components/TacticalButton';
import theme from '../theme';

const InspectionListScreen = ({ navigation }) => {
  const [inspections, setInspections] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchInspections = async () => {
    try {
      setLoading(true);
      const response = await api.get('/cc_assets/inspections/');
      setInspections(response.data); // Adjust if your API returns differently
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInspections();
  }, []);

  return (
    <ScrollView style={styles.container}>
      <TacticalButton
        title="➕ Create New Inspection"
        onPress={() => navigation.navigate('CreateInspection')}
        style={{ marginBottom: theme.spacing.md }}
      />

      {loading ? (
        <ActivityIndicator size="large" color={theme.colors.primary} />
      ) : inspections.length === 0 ? (
        <Text style={styles.emptyText}>No inspections found.</Text>
      ) : (
        inspections.map((item, index) => (
          <TacticalCard key={index}>
            <Text style={styles.assetName}>Asset: {item.asset_name}</Text>
            <Text>Inspected By: {item.inspected_by}</Text>
            <Text>Date: {item.inspection_date}</Text>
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

export default InspectionListScreen;
