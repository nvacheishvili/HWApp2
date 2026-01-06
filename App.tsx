import { useState } from 'react';
import { ScrollView, Image } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function App() {
  const [imageSource, setImageSource] = useState(
    require('./assets/images/cake.png'),
  );
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView
          contentContainerStyle={{ backgroundColor: 'green' }}
          showsVerticalScrollIndicator={true}
          // horizontal={true}
          // showsHorizontalScrollIndicator={false}
          onScrollBeginDrag={() => console.log('You have started to scroll')}
          onScroll={() => console.log('You are scrolling')}
          onScrollEndDrag={() => console.log('You have ended scrolling')}
        >
          <Image
            source={imageSource}
            style={{ width: 300, height: 300, backgroundColor: 'red' }}
            resizeMode={'contain'}
          />
          <Image
            source={imageSource}
            style={{ width: 300, height: 300, backgroundColor: 'red' }}
            resizeMode={'contain'}
          />
          <Image
            source={imageSource}
            style={{ width: 300, height: 300, backgroundColor: 'red' }}
            resizeMode={'contain'}
          />
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
