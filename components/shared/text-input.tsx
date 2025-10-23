
import tw from '@/constants/tw';
import { Ref } from 'react';
import { TextInput, type TextInputProps } from 'react-native';

type FocusableInput = Ref<TextInput> | undefined;

export type ThemedTextInputProps = TextInputProps & {
  ref?: FocusableInput
};

export function Ti({
  style,
  placeholderTextColor,
  ...rest
}: ThemedTextInputProps) {

  return (
    <TextInput
      ref={rest?.ref}
      style={[
        tw`text-black text-[14px] bg-transparent`,
        style
      ]}
      placeholderTextColor={placeholderTextColor || '#94A3B8'}
      {...rest}
    />
  );
}

