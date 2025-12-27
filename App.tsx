import { useState, useEffect } from 'react';
import { Text } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  const [content, handleContent] = useState('Hello World');
  const [howManyTimesDidYouClickIt, updateClickCount] = useState(0);

  useEffect(() => {
    console.log('Screen is rendered');
  }, []);

  useEffect(() => {
    console.log('Content has been updated');
  }, [content]);

  useEffect(() => {
    console.log('Click count has been updated');
  }, [howManyTimesDidYouClickIt]);

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Text
          onPress={() => {
            handleContent('Hello World, my name is Nata!');
            updateClickCount(value => value + 1);
          }}
        >
          {content} {howManyTimesDidYouClickIt}
        </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
