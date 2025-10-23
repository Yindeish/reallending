import { Path, Rect, Svg } from "react-native-svg";

const cancelModal = () => {
    return (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <Rect width="24" height="24" rx="12" fill="#F7F7F7" />
            <Path d="M12 10.8891L15.8891 7L17 8.11094L13.1109 12L17 15.8891L15.8891 17L12 13.1109L8.11094 17L7 15.8891L10.8891 12L7 8.11094L8.11094 7L12 10.8891Z" fill="#F70C0C" />
        </Svg>

    );
}

export default cancelModal;