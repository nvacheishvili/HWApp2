import MyText from './components/MyText/MyText';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, Alert } from 'react-native';
import style from './style';
function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View style={style.header}>
          <Text style={style.headerTitle}>Home</Text>
        </View>
        <View>
          <MyText
            title={'Nata'}
            fontSize={50}
            styles={{ color: 'green' }}
            onPress={() => {
              Alert.alert('You clicked on Nata');
            }}
          />
          <MyText title={'My Content Goes Here'} />
          <MyText />
        </View>
        <View style={style.footer}>
          <Text style={style.footerText}>Copyright 2025</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
