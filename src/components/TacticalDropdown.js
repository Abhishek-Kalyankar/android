import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import theme from '../theme';

const TacticalDropdown = ({
  label,
  selectedValue,
  onValueChange,
  items = [],
}) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={selectedValue}
          onValueChange={onValueChange}
          dropdownIconColor={theme.colors.textPrimary}
        >
          <Picker.Item label="Select" value={null} />
          {items.map(item => (
            <Picker.Item
              key={item.value}
              label={item.label}
              value={item.value}
            />
          ))}
        </Picker>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  label: {
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
    fontSize: 12,
  },
  pickerWrapper: {
    borderColor: theme.colors.border,
    borderWidth: 1,
    backgroundColor: theme.colors.card,
  },
});

export default TacticalDropdown;
