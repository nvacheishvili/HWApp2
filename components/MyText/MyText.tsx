import { Text } from 'react-native';
import style from './style';

type MyTextProps = {
  title?: string;
  fontSize?: number;
  styles?: object;
  onPress?: () => void;
};

const MyText = ({
  title = 'Hello World',
  fontSize,
  styles,
  onPress = () => {},
}: MyTextProps) => {
  return (
    <Text
      onPress={onPress}
      style={[
        style.text,
        style.fontStyles,
        { fontSize: fontSize },
        styles ? styles : null,
      ]}
    >
      {title}
    </Text>
  );
};

export default MyText;
