import { apiUrls } from "@/apis/apis";

import CommonHeader from "@/components/common-header";
import DashCard from "@/components/dash-cardadmin";
import Sidebar from "@/components/Sidebar";
import useGetQuery from "@/hooks/get-query.hook";
import useToast from "@/hooks/toast";
import { useSidebar } from "@/hooks/useSidebar";
import colors from "@/utils/colors";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const { isVisible, toggleSidebar, closeSidebar } = useSidebar();
  const [dashData, setDashData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const { showToast } = useToast();
  const { getQuery } = useGetQuery();

  const getDashData = () => {
    setIsLoading(true);
    getQuery({
      url: `${apiUrls.dashboard}`,
      onSuccess: async (res: any) => {
        console.log("Dashboard data:", res);
        setDashData(res.data);
        setIsLoading(false);
        setIsRefreshing(false);
      },
      onFail: (err: any) => {
        showToast("error", err);
        setIsLoading(false);
        setIsRefreshing(false);
      },
    });
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    getDashData();
  };

  useEffect(() => {
    getDashData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const screenWidth = Dimensions.get("window").width;

  const handleHamburgerPress = () => {
    toggleSidebar();
  };

  const handleMenuItemPress = (menuItem: string) => {
    // console.log("Menu item pressed:", menuItem);
  };

  // Dashboard cards data
  const dashboardCards = [
    {
      id: 1,
      title: "Total Training",
      count: dashData?.totalTraining,
      icon: "school-outline",
      iconColor: "#4CAF50",
      backgroundColor: "#F1F8E9",
      route: "reports-section/all-training-report",
    },
    {
      id: 2,
      title: "Master Trainer",
      count: dashData?.totalMaster,
      icon: "person-outline",
      iconColor: "#2196F3",
      backgroundColor: "#E3F2FD",
      route: "master-trainers/master-trainer",
    },
    {
      id: 3,
      title: "DIET Wise Training",
      count: dashData?.diet_wiseTraining,
      icon: "library-outline",
      iconColor: "#FF9800",
      backgroundColor: "#FFF3E0",
      route: "trainer-management/diet-wise-training",
    },
    {
      id: 4,
      title: "SCERT Training",
      count: dashData?.individualTraining,
      icon: "business-outline",
      iconColor: "#9C27B0",
      backgroundColor: "#F3E5F5",
      route: "trainer-management/scert-training",
    },
    {
      id: 5,
      title: "Participant List",
      count: dashData?.totalTeacher,
      icon: "people-outline",
      iconColor: "#607D8B",
      backgroundColor: "#ECEFF1",
      route: "reports-section/all-participant-list",
    },
    {
      id: 6,
      title: "Upcoming Training",
      count: dashData?.totalUpcomingTraining,
      icon: "calendar-outline",
      iconColor: "#00BCD4",
      backgroundColor: "#E0F2F1",
      route: "trainer-management/scert-training",
      param: { tableType: "Upcoming" },
    },
    {
      id: 7,
      title: "Ongoing Training",
      count: dashData?.totalOngoingTraining,
      icon: "play-circle-outline",
      iconColor: "#FFC107",
      backgroundColor: "#FFFDE7",
      route: "trainer-management/scert-training",
      param: { tableType: "Ongoing" },
    },
    {
      id: 8,
      title: "Completed Training",
      count: dashData?.totalCompletedTraining,
      icon: "checkmark-circle-outline",
      iconColor: "#4CAF50",
      backgroundColor: "#E8F5E8",
      route: "trainer-management/scert-training",
      param: { tableType: "Completed" },
    },
  ];

  const handleCardPress = (route: any, param: any) => {
    router.push({
      pathname: route,
      params: param,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      <View style={styles.content}>
        <CommonHeader
          leftComponentType="logo"
          showHamburgerMenu={true}
          onHamburgerPress={handleHamburgerPress}
          backgroundColor="transparent"
          mainTitle="SCERT "
        />

        {/* Dashboard Cards */}
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.appTheme} />
            <Text style={styles.loadingText}>Loading dashboard...</Text>
          </View>
        ) : (
          <ScrollView
            style={styles.scrollContainer}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={isRefreshing}
                onRefresh={handleRefresh}
                colors={[colors.appTheme]}
                tintColor={colors.appTheme}
              />
            }
          >
            <View style={styles.chartTitleContainer}>
              <View style={styles.titleLine} />
              <Text style={styles.chartTitle}>Dashboard</Text>
            </View>
            <View style={styles.cardsContainer}>
              {dashboardCards.map((card, index) => (
                <View key={card.id} style={styles.cardWrapper}>
                  <DashCard
                    image={null}
                    icon={card.icon}
                    iconColor={card.iconColor}
                    iconSize={40}
                    imageStyle={{}}
                    title={card.title}
                    count={card.count}
                    titleColor="#333333"
                    countColor="#666666"
                    backgroundColor={card.backgroundColor}
                    borderColor="#E0E0E0"
                    borderWidth={1}
                    borderRadius={12}
                    height={150}
                    shadowColor="#000"
                    shadowOpacity={0.1}
                    shadowRadius={4}
                    elevation={3}
                    onPress={() => {
                      handleCardPress(card.route, card.param);
                    }}
                  />
                </View>
              ))}
            </View>

            {/* Line Chart for Upcoming Training */}
            {/* <View style={styles.chartTitleContainer}>
            <View style={styles.titleLine} />
            <Text style={styles.chartTitle}>Upcoming Training</Text>
          </View>
          <View style={styles.chartContainer}>
            <LineChart
              data={dataLineChart}
              width={screenWidth - 40}
              height={220}
              chartConfig={chartConfig}
              style={styles.chart}
            />
          </View> */}

            {/* Bar chart for completed training */}
            {/* <View style={styles.chartTitleContainer}>
            <View style={styles.titleLine} />
            <Text style={styles.chartTitle}>Completed Training</Text>
          </View>
          <View style={styles.chartContainer}>
            <BarChart
              data={dataBarChart}
              width={screenWidth - 40}
              height={220}
              yAxisLabel=""
              yAxisSuffix=""
              chartConfig={chartConfig}
              verticalLabelRotation={30}
              style={styles.chart}
              fromZero={true}
            />
          </View> */}
          </ScrollView>
        )}
      </View>

      {/* Sidebar */}
      <Sidebar
        isVisible={isVisible}
        onClose={closeSidebar}
        onMenuItemPress={handleMenuItemPress}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: -Dimensions.get("window").height * 0.1, // Adjust this value as needed
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    backgroundColor: "#fff",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 400,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: colors.appTheme,
    fontWeight: "500",
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  scrollContent: {
    paddingVertical: 16,
    paddingBottom: 80,
  },
  cardsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 4,
  },
  cardWrapper: {
    width: "48%",
    marginBottom: 16,
  },
  text: {
    color: "#308e87",
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 50,
  },
  chartContainer: {
    marginTop: 8,
    marginBottom: 20,
    backgroundColor: "#ffffff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  chart: {
    borderRadius: 12,
  },
  chartTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 14,
    paddingHorizontal: 4,
  },
  titleLine: {
    width: 4,
    height: 20,
    backgroundColor: "#308e87",
    borderRadius: 2,
    marginRight: 12,
  },
  chartTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333333",
  },
});
