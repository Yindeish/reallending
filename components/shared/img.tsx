
import tw from '@/constants/tw';
import { Image, type ImageProps } from 'react-native';

export type ThemedImageProps = ImageProps;

export function Img({ style, ...otherProps }: ThemedImageProps) {

  return <Image style={[tw ``, style]} {...otherProps} />;
}
