import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  Button,
} from "react-native";
import config from "../../../../config.json";

function StatsScreen({ route, navigation }) {
  const API_URL = config.API_URL.replace(/\/$/, "");
  // route param is expected to be the short code (short_code or custom_alias)
  const { shortUrl } = route.params || {}; // shortUrl here holds the code
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // If no shortUrl param is passed, silently return to UrlsList (no popup)
    if (!shortUrl) return null;

    const fetchStats = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `${API_URL}/stats/${encodeURIComponent(shortUrl)}`
        );  
        if (!res.ok) {
          const text = await res.text();
          throw new Error(`HTTP ${res.status}: ${text}`);
        }
        const data = await res.json();
        setStats(data);
      } catch (e) {
        setError("Failed to fetch stats: " + (e.message || "Unknown error"));
      }
      setLoading(false);
    };
    fetchStats();
  }, [shortUrl]);

  if (!shortUrl) return null;
  if (loading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;
  if (error)
    return (
      <Text style={{ color: "red", textAlign: "center", marginTop: 32 }}>
        {error}
      </Text>
    );
  if (!stats)
    return (
      <Text style={{ textAlign: "center", marginTop: 32 }}>
        No stats found.
      </Text>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Statistics</Text>
      <View style={styles.row}>
        <Text>Total Clicks:</Text>
        <Text style={styles.value}>{stats.total_clicks ?? 0}</Text>
      </View>

      <Text style={styles.sectionTitle}>By Country</Text>
      <FlatList
        data={Object.entries(stats.by_country || {})}
        keyExtractor={([country]) => country}
        renderItem={({ item: [country, count] }) => (
          <View style={styles.row}>
            <Text>{country}</Text>
            <Text style={styles.value}>{count}</Text>
          </View>
        )}
      />

      <View style={styles.row}>
        <Text>Last Click:</Text>
        <Text style={styles.value}>{stats.last_click || "N/A"}</Text>
      </View>

      <Button title="Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16 },
  header: {
    fontWeight: "bold",
    fontSize: 22,
    marginBottom: 16,
    textAlign: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  value: { fontWeight: "bold" },
  sectionTitle: { fontWeight: "bold", marginTop: 16, marginBottom: 8 },
});

export default StatsScreen;
