import { useState } from 'react';
import { Alert, Image } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  const [imageSource, setImageSource] = useState({
    uri: 'https://aG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1089&q=80',
  });
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Image
          source={require('./assets/images/cake.png')}
          style={{ width: 300, height: 100, backgroundColor: 'red' }}
          resizeMode={'contain'}
        />
        <Image
          source={imageSource}
          style={{
            width: 300,
            height: 100,
            backgroundColor: 'green',
            marginTop: 100,
          }}
          resizeMode={'contain'}
          onError={() => {
            Alert.alert('Your image was unavailable so we fetched a local one');
            setImageSource(require('./assets/images/cake.png'));
          }}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
