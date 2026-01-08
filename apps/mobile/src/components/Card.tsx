import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { Colors, Theme } from '@/constants';

interface CardProps extends ViewProps {
  variant?: 'elevated' | 'outlined' | 'filled';
  padding?: keyof typeof Theme.spacing;
}

export function Card({
  variant = 'elevated',
  padding = 'md',
  style,
  children,
  ...props
}: CardProps) {
  const cardStyles = [
    styles.card,
    styles[variant],
    { padding: Theme.spacing[padding] },
    style,
  ];

  return (
    <View style={cardStyles} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: Theme.borderRadius.lg,
    backgroundColor: Colors.white,
  },
  elevated: {
    ...Theme.shadow.md,
  },
  outlined: {
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filled: {
    backgroundColor: Colors.backgroundSecondary,
  },
});
