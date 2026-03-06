import React from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';

type Props = {
  visible: boolean;
  message: string;
  type?: 'success' | 'error' | 'info';
};

export default function SlimToast({ visible, message, type = 'info' }: Props) {
  const bg =
    type === 'success' ? '#2A9D8F' : type === 'error' ? '#E63946' : '#4F46E5';
  return visible ? (
    <View pointerEvents="none" style={styles.container}>
      <View style={[styles.toast, { backgroundColor: bg }]}>
        <Text style={styles.text} numberOfLines={2}>
          {message}
        </Text>
      </View>
    </View>
  ) : null;
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 9999,
  },
  toast: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 16,
    minWidth: '60%',
    maxWidth: '90%',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 13,
    textAlign: 'center',
  },
});

