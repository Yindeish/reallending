import SentryProvider from "@/sentry";
import { persistor, store } from "@/state";
import TamaguiProviderComponent from "@/tamagui";
import { ReactNode } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

const Providers = ({ children }: { children: ReactNode }) => {
    return (
        <SentryProvider>
            <Provider store={store}>
                <PersistGate loading={null} persistor={persistor}>
                    <TamaguiProviderComponent>
                        <>
                            {children}
                        </>
                    </TamaguiProviderComponent>
                </PersistGate>
            </Provider>
        </SentryProvider>
    );
}

export default Providers;