import React from 'react';
import { View, type ViewProps } from 'react-native';

interface ProgressProps extends ViewProps {
  value: number; // 0-100
  max?: number;
  color?: string;
}

export function Progress({
  value,
  max = 100,
  color = 'bg-primary-500',
  className,
  ...props
}: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <View
      className={`bg-surface rounded-full h-2 overflow-hidden ${className || ''}`}
      {...props}
    >
      <View
        className={`h-full rounded-full ${color}`}
        style={{ width: `${percentage}%` }}
      />
    </View>
  );
}
