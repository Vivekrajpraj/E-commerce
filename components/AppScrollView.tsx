import React from "react";
import { ScrollView, ScrollViewProps } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Shared ScrollView with sensible defaults, similar to AppFlatList.
// Adds bottom padding, hides indicator, and uses a faster deceleration rate.

export default function AppScrollView(props: ScrollViewProps) {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      {...props}
      contentContainerStyle={
        props.contentContainerStyle
          ? [{ paddingBottom: insets.bottom + 16 }, props.contentContainerStyle]
          : { paddingBottom: insets.bottom + 16 }
      }
      showsVerticalScrollIndicator={false}
      decelerationRate="fast"
    >
      {props.children}
    </ScrollView>
  );
}
