
import tw from '@/constants/tw';
import { SafeAreaView, type SafeAreaViewProps } from 'react-native-safe-area-context';

export type ThemedSafeViewProps = SafeAreaViewProps

export function Sav({ style, ...otherProps }: ThemedSafeViewProps) {

  return <SafeAreaView style={[tw `relative bg-transparent`, style]} {...otherProps} />;
}
