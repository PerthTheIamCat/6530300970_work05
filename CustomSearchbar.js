import { Searchbar } from "react-native-paper";

// listRef คือ reference ของ FlatList ที่ส่งมาจาก App
export function CustomSearchbar({
  searchQuery,
  setSearchQuery,
  data,
  listRef,
}) {
  const handleSubmit = () => {
    if (!searchQuery) return;
    const index = data.findIndex((obj) => obj.title.includes(searchQuery));
    if (listRef?.current && index >= 0) {
      try {
        listRef.current.scrollToIndex({
          index,
          animated: true,
          viewPosition: 0,
        });
      } catch (e) {
        console.warn("scrollToIndex error", e);
      }
    }
  };

  return (
    <Searchbar
      placeholder="Search"
      value={searchQuery}
      onChangeText={setSearchQuery}
      style={{ marginBottom: 8 }}
      returnKeyType="search"
      onSubmitEditing={handleSubmit}
    />
  );
}
