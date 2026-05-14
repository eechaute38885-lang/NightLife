import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, SafeAreaView } from "react-native";

type Tab = "home" | "search" | "report" | "profile";

interface Venue {
  id: string;
  name: string;
  crowd: string;
  queue: string;
  rating: number;
  lastReport: string;
  isLive: boolean;
}

const SAMPLE_VENUES: Venue[] = [
  {
    id: "1",
    name: "Zouk Singapore",
    crowd: "Packed",
    queue: "15 min wait",
    rating: 4.5,
    lastReport: "2 min ago",
    isLive: true,
  },
  {
    id: "2",
    name: "Marquee",
    crowd: "Moderate",
    queue: "No queue",
    rating: 4.2,
    lastReport: "8 min ago",
    isLive: true,
  },
  {
    id: "3",
    name: "CÉ LA VI",
    crowd: "Light",
    queue: "No queue",
    rating: 4.7,
    lastReport: "15 min ago",
    isLive: true,
  },
  {
    id: "4",
    name: "Tanjong Beach Club",
    crowd: "Moderate",
    queue: "5 min wait",
    rating: 4.0,
    lastReport: "22 min ago",
    isLive: false,
  },
  {
    id: "5",
    name: "Atlas Bar",
    crowd: "Light",
    queue: "No queue",
    rating: 4.8,
    lastReport: "30 min ago",
    isLive: false,
  },
];

function VenueCard({ venue }: { venue: Venue }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.venueName}>{venue.name}</Text>
        {venue.isLive && (
          <View style={styles.liveBadge}>
            <Text style={styles.liveBadgeText}>LIVE</Text>
          </View>
        )}
      </View>
      <View style={styles.cardDetails}>
        <Text style={styles.detailText}>👥 {venue.crowd}</Text>
        <Text style={styles.detailText}>🚶 {venue.queue}</Text>
        <Text style={styles.detailText}>⭐ {venue.rating}</Text>
      </View>
      <Text style={styles.lastReport}>Last report: {venue.lastReport}</Text>
    </View>
  );
}

function HomeScreen() {
  return (
    <ScrollView style={styles.screen}>
      <Text style={styles.screenTitle}>Tonight in Singapore</Text>
      <Text style={styles.subtitle}>Live venues right now</Text>
      {SAMPLE_VENUES.map((venue) => (
        <VenueCard key={venue.id} venue={venue} />
      ))}
    </ScrollView>
  );
}

function SearchScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.screenTitle}>Search Venues</Text>
      <View style={styles.searchBox}>
        <Text style={styles.searchPlaceholder}>Search clubs, bars, lounges...</Text>
      </View>
      <Text style={styles.subtitle}>Popular categories</Text>
      <View style={styles.categoryRow}>
        {["Clubs", "Rooftop Bars", "Lounges", "Live Music"].map((cat) => (
          <View key={cat} style={styles.categoryChip}>
            <Text style={styles.categoryText}>{cat}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function ReportScreen() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <View style={styles.screen}>
      <Text style={styles.screenTitle}>Submit Live Report</Text>
      {submitted ? (
        <View style={styles.successContainer}>
          <Text style={styles.successIcon}>✅</Text>
          <Text style={styles.successText}>Report submitted!</Text>
          <Text style={styles.successSubtext}>Thanks for keeping NightLife live.</Text>
          <TouchableOpacity style={styles.primaryButton} onPress={() => setSubmitted(false)}>
            <Text style={styles.buttonText}>Submit Another</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View>
          <Text style={styles.subtitle}>Share what&apos;s happening at a venue</Text>
          <View style={styles.reportField}>
            <Text style={styles.fieldLabel}>Venue</Text>
            <View style={styles.fieldInput}>
              <Text style={styles.fieldPlaceholder}>Select a venue...</Text>
            </View>
          </View>
          <View style={styles.reportField}>
            <Text style={styles.fieldLabel}>Crowd Level</Text>
            <View style={styles.crowdRow}>
              {["Empty", "Light", "Moderate", "Packed"].map((level) => (
                <View key={level} style={styles.crowdChip}>
                  <Text style={styles.crowdText}>{level}</Text>
                </View>
              ))}
            </View>
          </View>
          <View style={styles.reportField}>
            <Text style={styles.fieldLabel}>Queue Time</Text>
            <View style={styles.fieldInput}>
              <Text style={styles.fieldPlaceholder}>Estimated wait...</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.primaryButton} onPress={() => setSubmitted(true)}>
            <Text style={styles.buttonText}>Submit Report</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

function ProfileScreen() {
  return (
    <View style={styles.screen}>
      <Text style={styles.screenTitle}>Profile</Text>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>NL</Text>
        </View>
        <Text style={styles.profileName}>NightLife User</Text>
        <Text style={styles.profileStat}>3 reports submitted</Text>
      </View>
      <View style={styles.profileSection}>
        <Text style={styles.sectionTitle}>Your Activity</Text>
        <Text style={styles.sectionContent}>Your recent venue reports will appear here.</Text>
      </View>
    </View>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("home");

  const renderScreen = () => {
    switch (activeTab) {
      case "home":
        return <HomeScreen />;
      case "search":
        return <SearchScreen />;
      case "report":
        return <ReportScreen />;
      case "profile":
        return <ProfileScreen />;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>NightLife</Text>
        <Text style={styles.tagline}>Singapore</Text>
      </View>
      <View style={styles.content}>{renderScreen()}</View>
      <View style={styles.tabBar}>
        {(
          [
            { key: "home", label: "Home", icon: "🏠" },
            { key: "search", label: "Search", icon: "🔍" },
            { key: "report", label: "Report", icon: "📝" },
            { key: "profile", label: "Profile", icon: "👤" },
          ] as const
        ).map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, activeTab === tab.key && styles.activeTab]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Text style={styles.tabIcon}>{tab.icon}</Text>
            <Text style={[styles.tabLabel, activeTab === tab.key && styles.activeTabLabel]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
  },
  header: {
    paddingTop: 16,
    paddingBottom: 12,
    paddingHorizontal: 20,
    backgroundColor: "#1A1A2E",
    borderBottomWidth: 1,
    borderBottomColor: "#2D2D44",
  },
  logo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#B366FF",
  },
  tagline: {
    fontSize: 13,
    color: "#8888AA",
    marginTop: 2,
  },
  content: {
    flex: 1,
  },
  screen: {
    flex: 1,
    padding: 20,
  },
  screenTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#8888AA",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#1A1A2E",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#2D2D44",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  venueName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
  },
  liveBadge: {
    backgroundColor: "#00CC66",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  liveBadgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "bold",
  },
  cardDetails: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 8,
  },
  detailText: {
    fontSize: 13,
    color: "#CCCCDD",
  },
  lastReport: {
    fontSize: 12,
    color: "#666680",
  },
  searchBox: {
    backgroundColor: "#1A1A2E",
    borderRadius: 10,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#2D2D44",
  },
  searchPlaceholder: {
    color: "#555566",
    fontSize: 15,
  },
  categoryRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  categoryChip: {
    backgroundColor: "#2D2D44",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  categoryText: {
    color: "#B366FF",
    fontSize: 14,
  },
  reportField: {
    marginBottom: 20,
  },
  fieldLabel: {
    color: "#CCCCDD",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
  },
  fieldInput: {
    backgroundColor: "#1A1A2E",
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: "#2D2D44",
  },
  fieldPlaceholder: {
    color: "#555566",
    fontSize: 15,
  },
  crowdRow: {
    flexDirection: "row",
    gap: 8,
  },
  crowdChip: {
    backgroundColor: "#2D2D44",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  crowdText: {
    color: "#CCCCDD",
    fontSize: 13,
  },
  primaryButton: {
    backgroundColor: "#B366FF",
    borderRadius: 10,
    padding: 16,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  successContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    paddingBottom: 80,
  },
  successIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  successText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#00CC66",
    marginBottom: 8,
  },
  successSubtext: {
    fontSize: 14,
    color: "#8888AA",
    marginBottom: 24,
  },
  profileCard: {
    alignItems: "center",
    backgroundColor: "#1A1A2E",
    borderRadius: 12,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#2D2D44",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#B366FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
  },
  profileName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  profileStat: {
    fontSize: 13,
    color: "#8888AA",
  },
  profileSection: {
    backgroundColor: "#1A1A2E",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "#2D2D44",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  sectionContent: {
    fontSize: 14,
    color: "#8888AA",
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#1A1A2E",
    borderTopWidth: 1,
    borderTopColor: "#2D2D44",
    paddingBottom: 8,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 6,
  },
  activeTab: {
    borderTopWidth: 2,
    borderTopColor: "#B366FF",
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  tabLabel: {
    fontSize: 11,
    color: "#666680",
  },
  activeTabLabel: {
    color: "#B366FF",
    fontWeight: "600",
  },
});
