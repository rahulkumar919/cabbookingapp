// src/components/ErrorBoundary.tsx
import React, { Component, ReactNode } from 'react';
import { StyleSheet, Button } from 'react-native';
import ThemedView from '@/components/themed/ThemedView';
import ThemedText from '@/components/themed/ThemedText';
import * as Updates from 'expo-updates';
import { scaleWidth, scaleFont, scaleHeight } from '../theme/scaling.constant';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: any) {
    console.log('ErrorBoundary caught:', error, info);
  }

  handleReload = async () => {
    this.setState({ hasError: false, error: undefined });
    try {
      await Updates.reloadAsync();
    } catch {
      console.warn('Failed to reload app');
    }
  };

render() {
  if (this.state.hasError) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText style={styles.title}>Something went wrong</ThemedText>
        <ThemedText style={styles.error}>
          {this.state.error?.message}
        </ThemedText>
        <Button title="Reload App" onPress={this.handleReload} />
      </ThemedView>
    );
  }

  return this.props.children;
}


}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: scaleWidth(24),
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: scaleFont(20),
    fontWeight: 'bold',
    marginBottom: scaleHeight(10),
  },
  error: {
    fontSize: scaleFont(14),
    color: 'red',
    textAlign: 'center',
    marginBottom: scaleHeight(16),
  },
});

export default ErrorBoundary;