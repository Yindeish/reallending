import tw from "@/constants/tw";
import { ViewProps } from "react-native";
import { Tv } from "./view";

export type ThemedContainerProps = ViewProps

const Container = ({children, style, ...otherProps}: ThemedContainerProps) => {

    return (
        <Tv style={[tw `w-full h-full px-[24px] bg-transparent`, style]} {...otherProps}>
            {children}
        </Tv>
    );
}
 
export default Container;