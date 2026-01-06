import {
  Button,
  Alert,
  TouchableOpacity,
  Text,
  Image,
  Pressable,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  const pressHandler = (displayAlertText: string = 'Pressed') => {
    Alert.alert(displayAlertText);
  };
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Button title={'Press me'} onPress={() => pressHandler()} />
        <TouchableOpacity onPress={() => pressHandler('asd')}>
          <Text>Press me</Text>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1089&q=80',
            }}
            style={{ width: 100, height: 100 }}
          />
        </TouchableOpacity>
        <Pressable onLongPress={() => pressHandler('You pressed pressable')}>
          <Text>Press me</Text>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1089&q=80',
            }}
            style={{ width: 100, height: 100 }}
          />
        </Pressable>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
