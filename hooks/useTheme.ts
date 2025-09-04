import { useColorScheme } from "react-native";
import Colors from "../constants/Colors";

export function useTheme(){
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme ?? "light"]
    return theme
}