import SafeAreaView from "@/components/SafeAreaView";
import { CATEGORY } from "@/utils/constants";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";

const HomeScreen = () => {
  const [searchText, setSearchText] = useState("");
  return (
    <SafeAreaView className="flex-1 p-4 bg-alabaster">
      <View className="flex-1 ">
        <TextInput
          placeholder="Search your thoughts..."
          placeholderTextColor="#393E46"
          className=" h-14 border border-gray-300 p-4 rounded-full bg-alabaster w-full"
          value={searchText}
          onChangeText={setSearchText}
        />

        <ScrollView horizontal>
          {CATEGORY.map((item) => {
            return (
              <Pressable key={item}>
                <Text>{item}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
