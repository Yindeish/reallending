

import tw from '@/constants/tw';
import { Text, type TextProps } from 'react-native';

export type ThemedTextProps = TextProps

export function Tt({
  style,
  ...rest
}: ThemedTextProps) {


  return (
    <Text
      style={[
        tw`bg-transparent`,
        style,
      ]}
      {...rest}
    />
  );
}
