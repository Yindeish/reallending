import * as Sentry from "@sentry/react-native";

Sentry.init({
    dsn: process.env.SENTRY_DSN!,
    sendDefaultPii: true,
});

export const sentry = Sentry.wrap(SentryProvider);
export const SENTRY_TOKEN = process.env.SENTRY_TOKEN!;


export default function SentryProvider({ children }: { children?: React.ReactNode }) {
    return <>{children}</>
}