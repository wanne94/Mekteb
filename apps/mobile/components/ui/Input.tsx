import React from 'react';
import {
  TextInput,
  View,
  Text,
  type TextInputProps,
} from 'react-native';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
}

export function Input({
  label,
  error,
  helperText,
  className,
  ...props
}: InputProps) {
  return (
    <View className="mb-4">
      {label && (
        <Text className="text-text-primary font-medium mb-2">{label}</Text>
      )}
      <TextInput
        className={`
          bg-white border rounded-lg px-4 py-3 text-text-primary
          ${error ? 'border-error-500' : 'border-border'}
          ${className || ''}
        `}
        placeholderTextColor="#94a3b8"
        {...props}
      />
      {error && (
        <Text className="text-error-500 text-sm mt-1">{error}</Text>
      )}
      {helperText && !error && (
        <Text className="text-text-muted text-sm mt-1">{helperText}</Text>
      )}
    </View>
  );
}
