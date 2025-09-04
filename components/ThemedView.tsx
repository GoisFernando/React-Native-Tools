import { View, StyleSheet } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useTheme } from "../hooks/useTheme"

const ThemedView = ({style = {}, safeView = false, ...props}) => {
    const theme = useTheme()
    if (!safeView){
        return (
            <View style={[
                {
                    backgroundColor: theme.backgroundColor
                },
                styles.container,
                style
            ]}
            {...props}/>
            )
    }

    const insets = useSafeAreaInsets()

    return (
        <View style={[
            {
                backgroundColor: theme.backgroundColor,
                paddingTop: insets.top,
                paddingBottom: insets.bottom,
            },
            styles.container,
            style
        ]}
        {...props}/>
    )
}

export default ThemedView

const styles = StyleSheet.create({
    container:{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
})