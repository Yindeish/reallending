
import tw from '@/constants/tw';
import { ScrollView, type ScrollViewProps } from 'react-native';

export type ThemedScrollViewProps = ScrollViewProps

export function Ts({ style, ...otherProps }: ThemedScrollViewProps) {

  return <ScrollView style={[tw `bg-transparent`, style]} {...otherProps} />;
}
