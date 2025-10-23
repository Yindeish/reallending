
import tw from '@/constants/tw';
import { Link, type LinkProps } from 'expo-router';

export type ThemedLinkProps = LinkProps

export function Li({
  style,
  ...rest
}: ThemedLinkProps) {

  return (
    <Link
      style={[
        tw ``,
        style,
      ]}
      {...rest}
    />
  );
}

