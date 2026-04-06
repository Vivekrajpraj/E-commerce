import { apiUrls } from "@/apis/apis";
import CommonHeader from "@/components/common-header";
import CustomModal from "@/components/custom-modal";
import Sidebar from "@/components/Sidebar";
import useGetQuery from "@/hooks/get-query.hook";
import useToast from "@/hooks/toast";
import { useSidebar } from "@/hooks/useSidebar";
import colors from "@/utils/colors";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ViewNoticeBoard() {
  const router = useRouter();
  const { isVisible, openSidebar, closeSidebar } = useSidebar();

  const [searchQuery, setSearchQuery] = useState("");
  const [noticeData, setNoticeData] = useState<any[]>([]);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const itemsPerPage = 10;

  const { showToast } = useToast();
  const { getQuery } = useGetQuery();

  useEffect(() => {
    fetchNotices(1, false);
    setPage(1);
  }, []);

  /* ================= API ================= */

  const fetchNotices = (pageNumber = 1, append = false, query = "") => {
    if (!append) setIsLoading(true);

    let url = `${apiUrls.notice.getNotices}?pageNumber=${pageNumber}&pageSize=${itemsPerPage}`;
    if (query) {
      url += `&search=${query}`;
    }

    getQuery({
      url,
      onSuccess: (res: any) => {
        const list = res?.data?.data ?? [];

        setHasMore(list.length === itemsPerPage);

        if (append) {
          setNoticeData((prev) => [...prev, ...list]);
        } else {
          setNoticeData(list);
        }

        setIsLoading(false);
        setRefreshing(false);
        setIsLoadingMore(false);
      },
      onFail: (err: any) => {
        showToast("error", err);
        setIsLoading(false);
        setRefreshing(false);
        setIsLoadingMore(false);
        setNoticeData([]); // Clear data on error
      },
    });
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setPage(1);
    setHasMore(true);
    fetchNotices(1, false, searchQuery);
  };

  const handleLoadMore = () => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    const nextPage = page + 1;
    setPage(nextPage);

    fetchNotices(nextPage, true, searchQuery);
  };

  /* ================= HANDLERS ================= */

  const handleHamburgerPress = () => openSidebar();
  const handleBackPress = () => router.back();

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1);
    setHasMore(true);
    fetchNotices(1, false, query);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedNotice(null);
  };

  const handleMenuItemPress = () => {
    closeSidebar();
  };

  // Render empty state when no notices found
  const renderEmptyState = () => {
    if (isLoading) return null;

    return (
      <View style={styles.emptyContainer}>
        <Ionicons name="document-text-outline" size={80} color="#ccc" />
        <Text style={styles.emptyTitle}>No Notice Found</Text>
        <Text style={styles.emptySubtitle}>
          {searchQuery
            ? `No results found for "${searchQuery}"`
            : "There are no notices available at the moment"}
        </Text>
        {searchQuery && (
          <TouchableOpacity
            style={styles.clearSearchButton}
            onPress={() => handleSearch("")}
          >
            <Text style={styles.clearSearchText}>Clear Search</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  // Render loading state for initial load
  const renderLoader = () => {
    if (!isLoading && noticeData.length > 0) return null;

    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={colors.appTheme} />
        <Text style={styles.loaderText}>Loading notices...</Text>
      </View>
    );
  };

  const renderNoticeCard = ({ item }: any) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.noticeTitle}>{item?.title}</Text>
        <Text style={styles.noticeDate}>{item?.date}</Text>
      </View>
      <View style={styles.noticeRow}>
        <Text style={styles.noticeName} numberOfLines={1}>
          {item?.notice.split(" ").slice(0, 8).join(" ")}.....
        </Text>
        <TouchableOpacity
          style={styles.inlineIconButton}
          onPress={() => {
            setSelectedNotice(item);
            setModalVisible(true);
          }}
        >
          <Ionicons name="chevron-forward" size={20} color={colors.appTheme} />
        </TouchableOpacity>
      </View>
      <Text style={styles.teacherName}>{item?.teachername}</Text>
    </View>
  );

  const renderModalContent = () => {
    if (!selectedNotice) return null;

    return (
      <View style={styles.modalContent}>
        <View style={styles.modalBody}>
          <Text style={styles.modalContentText}>{selectedNotice?.notice}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={colors.appTheme} barStyle="dark-content" />

      <CommonHeader
        title="Notice"
        onLeftPress={handleHamburgerPress}
        showBackArrow={true}
        onBackPress={handleBackPress}
      />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={20}
          color={colors.placeholderText}
          style={styles.searchIcon}
        />
        <TextInput
          style={styles.searchInput}
          placeholder="Search notices..."
          placeholderTextColor={colors.placeholderText}
          value={searchQuery}
          onChangeText={handleSearch}
          autoCorrect={false}
          autoCapitalize="none"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => handleSearch("")}>
            <Ionicons
              name="close-circle"
              size={20}
              color={colors.placeholderText}
            />
          </TouchableOpacity>
        )}
      </View>

      {/* List */}
      {isLoading && noticeData.length === 0 ? (
        renderLoader()
      ) : (
        <FlatList
          data={noticeData}
          renderItem={renderNoticeCard}
          keyExtractor={(item, index) =>
            item?.id?.toString() || index.toString()
          }
          contentContainerStyle={[
            styles.contentContainer,
            noticeData.length === 0 && styles.emptyContentContainer,
          ]}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListEmptyComponent={renderEmptyState}
          ListFooterComponent={
            isLoadingMore ? (
              <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color={colors.appTheme} />
                <Text style={styles.footerLoaderText}>Loading more...</Text>
              </View>
            ) : hasMore && noticeData.length > 0 ? (
              <View style={styles.footerSpacer} />
            ) : null
          }
        />
      )}

      {/* Modal */}
      <CustomModal
        visible={modalVisible}
        onClose={handleCloseModal}
        title="Notice Details"
      >
        {renderModalContent()}
      </CustomModal>

      {/* Sidebar */}
      <Sidebar
        isVisible={isVisible}
        onClose={closeSidebar}
        onMenuItemPress={handleMenuItemPress}
      />
    </SafeAreaView>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginVertical: 12,
    backgroundColor: colors.appWhite,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    paddingHorizontal: 12,
    height: 48,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: colors.appBlack,
    height: 48,
    paddingVertical: 0,
  },
  contentContainer: {
    padding: 20,
    flexGrow: 1,
  },
  emptyContentContainer: {
    flex: 1,
    justifyContent: "center",
  },
  separator: {
    height: 16,
  },
  card: {
    backgroundColor: colors.appWhite,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  noticeDate: {
    fontSize: 12,
    color: colors.placeholderText,
    fontWeight: "500",
  },
  noticeTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.appTheme,
    flex: 1,
    marginRight: 8,
    lineHeight: 22,
  },
  noticeName: {
    flex: 1,
    fontSize: 14,
    color: "#555",
    fontWeight: "500",
    lineHeight: 20,
  },
  teacherName: {
    fontSize: 12,
    color: colors.placeholderText,
    marginTop: 8,
    fontWeight: "400",
  },
  noticeRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  inlineIconButton: {
    paddingLeft: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {},
  modalHeader: {
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.placeholderText + "20",
  },
  modalHeaderTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  modalNoticeDate: {
    fontSize: 14,
    color: colors.placeholderText,
    fontWeight: "500",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.appTheme,
    marginBottom: 8,
    lineHeight: 26,
  },
  modalBody: {},
  modalContentText: {
    fontSize: 16,
    color: colors.appBlack,
    lineHeight: 24,
    textAlign: "justify",
  },
  actioniconContainer: { flexDirection: "row", alignItems: "center" },
  actioniconButton: { padding: 8, marginLeft: 8 },

  // Empty State Styles
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#666",
    marginTop: 16,
    marginBottom: 8,
    fontFamily: "Quicksand_SemiBold",
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#999",
    textAlign: "center",
    marginBottom: 20,
    paddingHorizontal: 40,
    fontFamily: "Quicksand_Regular",
  },
  clearSearchButton: {
    backgroundColor: colors.appTheme,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginTop: 10,
  },
  clearSearchText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
    fontFamily: "Quicksand_Medium",
  },

  // Loader Styles
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loaderText: {
    fontSize: 14,
    color: "#999",
    marginTop: 12,
    fontFamily: "Quicksand_Regular",
  },

  // Footer Loader Styles
  footerLoader: {
    paddingVertical: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
  },
  footerLoaderText: {
    fontSize: 14,
    color: "#999",
    fontFamily: "Quicksand_Regular",
  },
  footerSpacer: {
    height: 20,
  },
});
