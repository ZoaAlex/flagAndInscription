import { Image, Text, View } from "react-native";


export default function countrieComponent({item}:any) {

    return (
        <View>
                <View>
                    <Image source={{uri:item.flag}} style={{width:50, height:50}} />
                </View>
                <View>
                    <Text>{item.name}</Text>
                </View>
        </View>
    );
}