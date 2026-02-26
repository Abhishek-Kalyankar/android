import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Alert } from 'react-native';
import TacticalDropdown from '../components/TacticalDropdown';
import TacticalButton from '../components/TacticalButton';
import theme from '../theme';
import api from '../api/axios';

const InspectionCreateScreen = ({ navigation }) => {
  const [assets, setAssets] = useState([]);
  const [personnel, setPersonnel] = useState([]);

  const [selectedAsset, setSelectedAsset] = useState(null);
  const [inspectionDate, setInspectionDate] = useState('');
  const [inspectedBy, setInspectedBy] = useState(null);
  const [inspectionResult, setInspectionResult] = useState(null);
  const [notes, setNotes] = useState('');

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
    if (!selectedAsset || !inspectionDate || !inspectedBy || !inspectionResult) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    try {
      await api.post('/cc_assets/inspections/', {
        asset: selectedAsset,
        inspection_date: inspectionDate,
        inspected_by: inspectedBy,
        status: inspectionResult,
        notes,
      });
      Alert.alert('Success', 'Inspection created');
      navigation.goBack();
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to create inspection');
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
        placeholder="Inspection Date (YYYY-MM-DD)"
        placeholderTextColor={theme.colors.textMuted}
        value={inspectionDate}
        onChangeText={setInspectionDate}
      />

      <TacticalDropdown
        label="Inspected By"
        selectedValue={inspectedBy}
        onValueChange={setInspectedBy}
        items={personnel}
      />

      <TacticalDropdown
        label="Inspection Result"
        selectedValue={inspectionResult}
        onValueChange={setInspectionResult}
        items={[
          { label: 'Passed', value: 'Passed' },
          { label: 'Failed', value: 'Failed' },
          { label: 'Needs Upgrade', value: 'Needs-Upgrade' },
          { label: 'Upcoming', value: 'Upcoming' },
        ]}
      />

      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Notes"
        placeholderTextColor={theme.colors.textMuted}
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      <TacticalButton title="Submit Inspection" onPress={handleSubmit} />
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

export default InspectionCreateScreen;
