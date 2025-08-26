import { View, StyleSheet, TouchableOpacity } from "react-native";
import { Card, Avatar, Text, Divider } from "react-native-paper";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";

export function CustomCard({
  item,
  index,
  handleLikePress,
  handleCommentPress,
  handleSharePress,
}) {
  return (
    <Card key={index}>
      <Card.Title
        title={item.firstName + " " + item.lastName}
        subtitle={new Date(item.date).toLocaleDateString("en-EN")}
        left={() => {
          return <Avatar.Image source={{ uri: item.avatar }} size={50} />;
        }}
        right={() => {
          return (
            <MaterialCommunityIcons
              name="android-messages"
              size={24}
              color="black"
            />
          );
        }}
      />
      <Card.Content>
        <Text variant="titleLarge">{item.title}</Text>
        <Text variant="bodyMedium">{item.description}</Text>
      </Card.Content>
      {item.cover && (
        <View style={{ flexDirection: "row" }}>
          <Card.Cover
            source={{ uri: item.cover }}
            style={{ flex: 1, aspectRatio: 1 }}
          />
        </View>
      )}
      <View
        style={{
          flexDirection: "row",
          width: "100%",
          paddingHorizontal: 10,
          justifyContent: "space-between",
          paddingVertical: 8,
        }}
      >
        <Text variant="bodySmall">
          {item.like ? `${item.like} like` : null}
        </Text>
        <Text variant="bodySmall">
          {item.comments ? `${item.comments} comments` : null}{" "}
          {item.shares ? `${item.shares} shares` : null}
        </Text>
      </View>
      <Card.Actions style={{ flex: 1, flexDirection: "column" }}>
        <Divider style={{ width: "100%", marginVertical: 4 }} />
        <View
          style={{
            flex: 1,
            flexDirection: "row",
            justifyContent: "space-evenly",
            alignItems: "center",
            width: "100%",
          }}
        >
          <TouchableOpacity
            style={styles.iconContainer}
            onPress={() => {
              handleLikePress(index);
            }}
          >
            <AntDesign name="like2" size={18} color="black" />
            <Text variant="bodyMedium">Like</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconContainer}
            onPress={() => {
              handleCommentPress(index);
            }}
          >
            <AntDesign name="message1" size={18} color="black" />
            <Text variant="bodyMedium">Comment</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconContainer}
            onPress={() => {
              handleSharePress(index);
            }}
          >
            <AntDesign name="sharealt" size={18} color="black" />
            <Text variant="bodyMedium">Share</Text>
          </TouchableOpacity>
        </View>
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    fontSize: 18,
  },
});
