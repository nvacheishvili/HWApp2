import { Text } from 'react-native';
import style from './style';
const MyText = () => {
  return <Text style={[style.text, style.fontStyles]}>Hello World</Text>;
};
export default MyText;
