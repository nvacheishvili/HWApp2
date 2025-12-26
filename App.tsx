import MyText from './components/MyText/MyText';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <MyText />
        <MyText />
        <MyText />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
