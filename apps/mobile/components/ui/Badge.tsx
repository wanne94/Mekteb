import React from 'react';
import { View, Text, type ViewProps } from 'react-native';

interface BadgeProps extends ViewProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'default';
}

const variantStyles = {
  primary: 'bg-primary-100',
  success: 'bg-success-100',
  warning: 'bg-warning-100',
  error: 'bg-error-100',
  default: 'bg-surface',
};

const textVariantStyles = {
  primary: 'text-primary-700',
  success: 'text-success-700',
  warning: 'text-warning-700',
  error: 'text-error-700',
  default: 'text-text-secondary',
};

export function Badge({
  children,
  variant = 'default',
  className,
  ...props
}: BadgeProps) {
  return (
    <View
      className={`px-2 py-1 rounded-full ${variantStyles[variant]} ${className || ''}`}
      {...props}
    >
      <Text className={`text-xs font-medium ${textVariantStyles[variant]}`}>
        {children}
      </Text>
    </View>
  );
}
