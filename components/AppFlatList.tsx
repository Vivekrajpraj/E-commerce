import React from "react";
import { FlatList, FlatListProps } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// A thin wrapper that applies common scrolling defaults throughout the app.
// - hides vertical indicator
// - adds a bottom padding so content isn't obscured by tab bar
// - uses a faster deceleration rate for smoother feel
// - forwards all other props to the underlying FlatList

export default function AppFlatList<T>(props: FlatListProps<T>) {
  const insets = useSafeAreaInsets();

  return (
    <FlatList
      {...props}
      contentContainerStyle={
        props.contentContainerStyle
          ? [{ paddingBottom: insets.bottom + 16 }, props.contentContainerStyle]
          : { paddingBottom: insets.bottom + 16 }
      }
      showsVerticalScrollIndicator={false}
      decelerationRate="fast"
      keyboardShouldPersistTaps="handled"
    />
  );
}
