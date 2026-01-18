import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';

interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({ message }: LoadingScreenProps) {
  return (
    <View className="flex-1 items-center justify-center bg-background-light">
      <ActivityIndicator size="large" color="#E5A800" />
      {message && (
        <Text className="text-text-secondary mt-4">{message}</Text>
      )}
    </View>
  );
}
