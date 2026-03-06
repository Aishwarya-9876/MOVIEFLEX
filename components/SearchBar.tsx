import {Image, View, Text, TextInput} from "react-native"
import React from "react";
import {icons} from "@/constants/icons";
//says types of props
interface Props {
    placeholder:string;
    onPress?:()=>void;
    value?:string;
    onChangeText?:(text:string) => void;
}
const SearchBar = ({placeholder,onPress,value,onChangeText}:Props) => {


    return (
        <View className="flex-row items-center bg-dark-200 rounded-full px-5 py-4">
            <Image
                source={icons.search}
                className="size-5"
                resizeMode="contain"
                tintColor="#ab8bff"
            />
            <TextInput
                // onPress={onPress}//event property=argument
            placeholder={placeholder}
            value={value}
            onChangeText={onChangeText}
            placeholderTextColor="#000000"
            className="flex-1 ml-2 text-black"/>

        </View>
    )
}
export default SearchBar;