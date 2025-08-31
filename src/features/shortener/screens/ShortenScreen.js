import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Share,
  Alert,
  Linking,
  Platform,
  ActivityIndicator,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import DateTimePicker from '@react-native-community/datetimepicker';
import config from '../../../../config.json';
import { navigate } from '../../../navigation/NavigationService';

export default function ShortenScreen({ navigation }) {
  const API_URL = config.API_URL;
  const [longUrl, setLongUrl] = useState('');
  const [alias, setAlias] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [loading, setLoading] = useState(false);

  // Date Picker States
  const [expiryDate, setExpiryDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handlePaste = async () => {
    const text = await Clipboard.getStringAsync();
    setLongUrl(text);
  };

  const handleShorten = async () => {
    if (!longUrl) {
      Alert.alert('Error', 'Please enter a URL');
      return;
    }

    setLoading(true);
    try {
      const formattedExpiry = expiryDate.toISOString().slice(0, 19);

      const res = await fetch(`${API_URL}/shorten`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          long_url: longUrl,
          custom_alias: alias || null,
          expires_at: formattedExpiry,
        }),
      });

      const data = await res.json();
      if (data.short_url) {
        setShortUrl(data.short_url);
      } else {
        Alert.alert("Error", data.error || "Failed to shorten URL");
      }
    } catch (e) {
      Alert.alert('Error', `Network error: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    Clipboard.setStringAsync(shortUrl);
    Alert.alert('Copied!', 'Short URL copied to clipboard');
  };

  const handleShare = () => {
    if (shortUrl) Share.share({ message: shortUrl });
  };

  const handleVisit = () => {
    if (shortUrl) {
      Linking.openURL(shortUrl);
    }
  };

  const onChangeDate = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setExpiryDate(selectedDate);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerBtn} onPress={() => navigate('UrlsList')}>
          <Text style={styles.headerBtnText}>View All URLs</Text>
        </TouchableOpacity>
      </View>

      {/* URL Input */}
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Paste or type long URL"
          value={longUrl}
          onChangeText={setLongUrl}
        />
        <TouchableOpacity style={styles.secondaryBtn} onPress={handlePaste}>
          <Text style={styles.secondaryBtnText}>Paste</Text>
        </TouchableOpacity>
      </View>

      {/* Alias Input */}
      <TextInput
        style={styles.input}
        placeholder="Optional custom alias"
        value={alias}
        onChangeText={setAlias}
      />

      {/* Date Picker */}
      <TouchableOpacity style={styles.dateBtn} onPress={() => setShowDatePicker(true)}>
        <Text style={styles.dateBtnText}>Expiry: {expiryDate.toDateString()}</Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={expiryDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onChangeDate}
          minimumDate={new Date()}
        />
      )}

      {/* Shorten Button */}
      <TouchableOpacity
        style={[styles.mainBtn, loading && { opacity: 0.7 }]}
        onPress={handleShorten}
        disabled={loading}
      >
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.mainBtnText}>Shorten</Text>}
      </TouchableOpacity>

      {/* Result */}
      {shortUrl ? (
        <View style={styles.resultSection}>
          <Text style={styles.resultLabel}>Shortened URL:</Text>
          <View style={styles.resultRow}>
            <TextInput style={styles.resultInput} value={shortUrl} editable={false} />
            <TouchableOpacity style={styles.secondaryBtn} onPress={handleCopy}>
              <Text style={styles.secondaryBtnText}>Copy</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={() => navigate('Stats', { shortUrl })}
            >
              <Text style={styles.secondaryBtnText}>Stats</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.resultActions}>
            <TouchableOpacity style={styles.mainBtn} onPress={handleShare}>
              <Text style={styles.mainBtnText}>Share</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.mainBtn} onPress={handleVisit}>
              <Text style={styles.mainBtnText}>Visit</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f9fafb" },

  header: { flexDirection: 'row', justifyContent: 'flex-end', marginBottom: 20 },
  headerBtn: { backgroundColor: "#e2e8f0", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 6 },
  headerBtnText: { color: "#1e293b", fontWeight: "600" },

  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    marginBottom: 12
  },

  secondaryBtn: {
    backgroundColor: "#e2e8f0",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    marginLeft: 8
  },
  secondaryBtnText: { color: "#1e293b", fontWeight: "500" },

  dateBtn: {
    backgroundColor: "#f1f5f9",
    padding: 12,
    borderRadius: 8,
    marginBottom: 16
  },
  dateBtnText: { color: "#475569", fontSize: 16 },

  mainBtn: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8
  },
  mainBtnText: { color: "#fff", fontWeight: "600", fontSize: 16 },

  resultSection: { marginTop: 28, backgroundColor: "#fff", padding: 16, borderRadius: 8, elevation: 1 },
  resultLabel: { fontWeight: '600', marginBottom: 8, fontSize: 16 },
  resultRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  resultInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#f8fafc",
    fontSize: 15
  },
  resultActions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }
});
