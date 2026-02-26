import React, { useState, useEffect } from 'react';
import { ScrollView, StyleSheet, TextInput, Alert } from 'react-native';
import TacticalDropdown from '../components/TacticalDropdown';
import TacticalButton from '../components/TacticalButton';
import api from '../api/axios';
import theme from '../theme';

const MaintenanceCreateScreen = ({ navigation }) => {
  const [assets, setAssets] = useState([]);
  const [personnel, setPersonnel] = useState([]);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [performedBy, setPerformedBy] = useState(null);
  const [maintenanceType, setMaintenanceType] = useState(null);
  const [maintenanceDate, setMaintenanceDate] = useState('');
  const [description, setDescription] = useState('');
  const [nextSchedule, setNextSchedule] = useState('');
  const [notes, setNotes] = useState('');

  const staticTypes = [
    { label: 'Emergency', value: 'Emergency' },
    { label: 'Repair', value: 'Repair' },
    { label: 'Part-Replacement', value: 'Part-Replacement' },
    { label: 'Patch-Update', value: 'Patch-Update' },
    { label: 'Upgrade', value: 'Upgrade' },
  ];

  useEffect(() => {
    const fetchDropdowns = async () => {
      try {
        const assetsRes = await api.get('/cc_assets/assets/');
        const personnelRes = await api.get('/cc_assets/personnel');
        setAssets(assetsRes.data.map(a => ({ label: a.name, value: a.id })));
        setPersonnel(personnelRes.data.map(p => ({ label: p.name, value: p.id })));
      } catch (err) {
        console.error(err);
      }
    };
    fetchDropdowns();
  }, []);

  const handleSubmit = async () => {
    if (!selectedAsset || !performedBy || !maintenanceType || !maintenanceDate) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    try {
      await api.post('/cc_assets/maintenance/', {
        asset: selectedAsset,
        performed_by: performedBy,
        maintenance_type: maintenanceType,
        maintenance_date: maintenanceDate,
        description,
        next_scheduled: nextSchedule,
        notes,
      });
      Alert.alert('Success', 'Maintenance record created');
      navigation.goBack();
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to create maintenance record');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <TacticalDropdown
        label="Asset"
        selectedValue={selectedAsset}
        onValueChange={setSelectedAsset}
        items={assets}
      />

      <TextInput
        style={styles.input}
        placeholder="Maintenance Date (YYYY-MM-DD)"
        placeholderTextColor={theme.colors.textMuted}
        value={maintenanceDate}
        onChangeText={setMaintenanceDate}
      />

      <TacticalDropdown
        label="Performed By"
        selectedValue={performedBy}
        onValueChange={setPerformedBy}
        items={personnel}
      />

      <TacticalDropdown
        label="Maintenance Type"
        selectedValue={maintenanceType}
        onValueChange={setMaintenanceType}
        items={staticTypes}
      />

      <TextInput
        style={[styles.input, { height: 60 }]}
        placeholder="Description"
        placeholderTextColor={theme.colors.textMuted}
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <TextInput
        style={[styles.input, { height: 60 }]}
        placeholder="Next Scheduled Maintenance (YYYY-MM-DD)"
        placeholderTextColor={theme.colors.textMuted}
        value={nextSchedule}
        onChangeText={setNextSchedule}
        multiline
      />

      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Notes"
        placeholderTextColor={theme.colors.textMuted}
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      <TacticalButton title="Submit Maintenance" onPress={handleSubmit} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.card,
    color: theme.colors.textPrimary,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
});

export default MaintenanceCreateScreen;
