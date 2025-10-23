import tw from "@/constants/tw";
import { ThemedTextProps, Tt } from "./text";
import { ThemedTouchableOpacityProps, To } from "./touchable-opacity";

const Btn = ({ container: { onPress, style: containerStyle, ...otherContainerProps }, text: { style: textStyle, children: textChild, ...otherTextProps } }: { container: ThemedTouchableOpacityProps, text: ThemedTextProps }) => {
    return (
        <To onPress={onPress} style={[tw`w-full h-[46px] flex-row items-center justify-center bg-[#5A189A] rounded-[10px]`, containerStyle]} {...otherContainerProps}>
            <Tt style={[tw`text-[14px] text-white font-semibold`, textStyle]} {...otherTextProps}>{textChild}</Tt>
        </To>
    );
}

export default Btn;