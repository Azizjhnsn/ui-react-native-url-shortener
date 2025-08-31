import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Share,
  Linking,
  RefreshControl,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import config from '../../../../config.json';
import { navigate } from '../../../navigation/NavigationService';

function UrlsListScreen({ navigation }) {
  const API_URL = config.API_URL.replace(/\/$/, ''); // remove trailing slash
  const [urls, setUrls] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const fetchUrls = async () => {
    setRefreshing(true);
    try {
      const res = await fetch(`${API_URL}/urls`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const urlList = data.urls || data.data || data; // handle many shapes
      setUrls(Array.isArray(urlList) ? urlList : []);
    } catch (e) {
      Alert.alert('Error', `Failed to fetch URLs: ${e.message}`);
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  const buildFullShortUrl = (item) => {
    // prefer server-provided full url
    if (item.short_url) return item.short_url;
    // if short_code or custom_alias exists, build one from API_URL
    const code = item.short_code || item.custom_alias || null;
    if (code) return `${API_URL}/${code}`;
    // else try to extract from short_url if present
    if (item.short_url) {
      return item.short_url;
    }
    return ''; // fallback
  };

  const getShortCodeForStats = (item) => {
    // Prefer the explicit short_code, then custom_alias, otherwise extract last path segment from short_url
    if (item.short_code) return item.short_code;
    if (item.custom_alias) return item.custom_alias;
    if (item.short_url) {
      try {
        const url = new URL(item.short_url);
        const path = url.pathname.replace(/\/$/, ''); // remove trailing slash
        const segs = path.split('/');
        return segs.pop() || segs.pop();
      } catch (err) {
        // If item.short_url is not a full URL, attempt simple split:
        const segs = item.short_url.split('/');
        return segs.filter(Boolean).pop();
      }
    }
    return null;
  };

  const handleCopy = async (item) => {
    const full = buildFullShortUrl(item);
    if (!full) return Alert.alert('Error', 'No short URL available to copy');
    await Clipboard.setStringAsync(full);
    Alert.alert('Copied!', 'Short URL copied to clipboard');
  };

  const handleVisit = (item) => {
    const full = buildFullShortUrl(item);
    if (!full) return Alert.alert('Error', 'No short URL available to open');
    Linking.openURL(full);
  };

const handleStats = (item) => {
  const code = item.short_code || item.custom_alias || extractCodeFromUrl(item.short_url);
  if (!code) {
    return Alert.alert('Error', 'Could not determine short code for this URL');
  }
  navigate('Stats', { shortUrl: code });
};


  const handleShare = (item) => {
    const full = buildFullShortUrl(item);
    if (!full) return Alert.alert('Error', 'No short URL available to share');
    Share.share({ message: full });
  };

  const renderItem = ({ item }) => (
    <View style={styles.row}>
      <Text style={styles.urlText} numberOfLines={1}>{item.long_url}</Text>
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => handleCopy(item)} style={styles.actionBtn}>
          <Text>Copy</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleVisit(item)} style={styles.actionBtn}>
          <Text>Visit</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleStats(item)} style={styles.actionBtn}>
          <Text>Stats</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleShare(item)} style={styles.actionBtn}>
          <Text>Share</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={urls}
        keyExtractor={(item) => (item.id ? item.id.toString() : (item.short_code || item.short_url || Math.random().toString()))}
        renderItem={renderItem}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={fetchUrls} />}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 32 }}>No URLs found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 8 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  urlText: { flex: 1, marginRight: 8, color: '#333' },
  actions: { flexDirection: 'row', flexWrap: 'wrap' },
  actionBtn: { backgroundColor: '#eee', padding: 8, borderRadius: 6, marginLeft: 4, marginTop: 4 },
});

export default UrlsListScreen;
