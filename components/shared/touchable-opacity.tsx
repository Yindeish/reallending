
import tw from '@/constants/tw';
import { TouchableOpacity, type TouchableOpacityProps } from 'react-native';

export type ThemedTouchableOpacityProps = TouchableOpacityProps

export function To({ style,...otherProps }: ThemedTouchableOpacityProps) {

  return <TouchableOpacity style={[tw `bg-transparent`, style]} {...otherProps} />;
}
