import { defaultConfig } from '@tamagui/config/v4';
import { ReactNode } from 'react';
import { createTamagui, TamaguiProvider } from 'tamagui';

const config = createTamagui(defaultConfig)

const TamaguiProviderComponent = ({ children }: { children: ReactNode }) => (
  <TamaguiProvider config={config}>
    {children}
  </TamaguiProvider>
);

export default TamaguiProviderComponent;