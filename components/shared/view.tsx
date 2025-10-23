
import tw from '@/constants/tw';
import { View, type ViewProps } from 'react-native';

export type ThemedViewProps = ViewProps;

export function Tv({ style, ...otherProps }: ThemedViewProps) {

  return <View style={[tw `w-full bg-transparent`, style]} {...otherProps} />;
}
