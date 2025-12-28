import { useState, useEffect, useRef } from 'react';
import { Text, TextInput } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  const [content, handleContent] = useState('Hello World, press me to know me');
  const [howManyTimesDidYouClickIt, updateClickCount] = useState(0);

  const inputBox = useRef<TextInput>(null);

  console.log(
    'This is a value of input box when the screen is rendering',
    inputBox,
  );

  useEffect(() => {
    console.log('Screen is rendered');
    setTimeout(() => {
      console.log(
        'After a little delay, show us how the inputBox value changes',
        inputBox,
      );
    }, 0);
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
        <TextInput ref={inputBox} style={{ borderWidth: 1, padding: 10 }} />
        <Text
          onPress={() => {
            handleContent(
              'Hello World, my name is Nata you can type yours above!',
            );
            updateClickCount(value => value + 1);
            inputBox?.current?.focus();
          }}
        >
          {content} {howManyTimesDidYouClickIt}
        </Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
