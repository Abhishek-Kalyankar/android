import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import theme from '../theme';

const TacticalButton = ({
  title,
  onPress,
  variant = 'primary',
  style,
}) => {
  const backgroundColor =
    variant === 'warning'
      ? theme.colors.warning
      : variant === 'danger'
      ? theme.colors.danger
      : theme.colors.primary;

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor }, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 2, // sharp edges
  },
  text: {
    color: theme.colors.textPrimary,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});

export default TacticalButton;
