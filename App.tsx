import { View, Text, Button } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useCounter } from './hooks/useCounter';

function App() {
  const { count, increment, decrement, reset } = useCounter();
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View>
          <Text>Count {count}</Text>
          <Button title="+" onPress={increment} />
          <Button title="-" onPress={decrement} />
          <Button title="Reset" onPress={reset} />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
