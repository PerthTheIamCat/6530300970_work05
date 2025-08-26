import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, FlatList } from "react-native";
import { CustomCard } from "./CustomCard";
import Data from "./data.json";
import Constant from "expo-constants";
import { useState, useRef } from "react";
import { CustomSearchbar } from "./CustomSearchbar";

export default function App() {
  const [data, setData] = useState(Data.list);
  const [searchQuery, setSearchQuery] = useState("");
  const listRef = useRef(null);

  const handleLikePress = (index) => {
    const newData = [...data];
    if (!newData[index].like) {
      newData[index].like = 1;
    } else {
      newData[index].like += 1;
    }
    setData(newData);
  };

  const handleCommentPress = (index) => {
    const newData = [...data];
    if (!newData[index].comments) {
      newData[index].comments = 1;
    } else {
      newData[index].comments += 1;
    }
    setData(newData);
  };

  const handleSharePress = (index) => {
    const newData = [...data];
    if (!newData[index].shares) {
      newData[index].shares = 1;
    } else {
      newData[index].shares += 1;
    }
    setData(newData);
  };

  return (
    <View style={styles.container}>
      <FlatList
        style={{ flex: 1 }}
        data={data}
        renderItem={({ item, index }) => (
          <CustomCard
            item={item}
            index={index}
            handleLikePress={handleLikePress}
            handleCommentPress={handleCommentPress}
            handleSharePress={handleSharePress}
          />
        )}
        keyExtractor={(item) => item.cardID.toString()}
        ListHeaderComponent={
          <CustomSearchbar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            data={data}
            listRef={listRef}
          />
        }
        ref={listRef}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Constant.statusBarHeight,
    backgroundColor: "#ecf0f1",
    padding: 8,
  },
});
