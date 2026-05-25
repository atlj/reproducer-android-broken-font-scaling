/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { useLayoutEffect, useRef, useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const { fontScale } = useWindowDimensions();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ backgroundColor: 'white', flex: 1 }}>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <Text style={{ fontSize: 20, color: 'red' }} allowFontScaling={false}>
          Font Scale: {fontScale}
        </Text>
        <View style={{ gap: 16, marginTop: 20 }}>
          <MeasuredText fontSize={16} />
          <MeasuredText fontSize={24} />
          <MeasuredText fontSize={30} />
          <MeasuredText fontSize={32} />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function MeasuredText({ fontSize }: { fontSize: number }) {
  const [measurements, setMeasurements] = useState<null | [number, number]>(
    null,
  );
  const ref = useRef<Text>(null);
  useLayoutEffect(() => {
    ref.current?.measure((_x, _y, width, height) => {
      setMeasurements([width, height]);
    });
  }, []);

  return (
    <View style={{ alignItems: 'flex-start' }}>
      <Text ref={ref} style={{ fontSize, borderColor: 'red', borderWidth: 1 }}>
        Font size {fontSize}
      </Text>
      {measurements ? (
        <Text allowFontScaling={false}>
          Width: {measurements[0]}. Height: {measurements[1]}
        </Text>
      ) : null}
    </View>
  );
}

export default App;
