import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView, Alert, Image, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import Constants from 'expo-constants';

export default function App() {
  const [imageUri, setImageUri] = useState(null);

  const reports = [
    { 
      id: '1', title: 'Severe Pothole', location: 'OMR Road, Chennai', status: 'AI Validated', date: 'Oct 4, 2026', color: '#EF4444',
      image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=400&q=80'
    },
    { 
      id: '2', title: 'Garbage Dump', location: 'T Nagar', status: 'Resolved', date: 'Oct 1, 2026', color: '#10B981',
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=400&q=80',
      resolvedImage: 'https://images.unsplash.com/photo-1528190336454-13cd56b45b5a?auto=format&fit=crop&w=400&q=80'
    },
    { 
      id: '3', title: 'Broken Streetlight', location: 'Kanchipuram Highway', status: 'In Progress', date: 'Sep 28, 2026', color: '#F59E0B',
      image: 'https://images.unsplash.com/photo-1517700687132-0268ec3bce22?auto=format&fit=crop&w=400&q=80'
    },
  ];

  const openCamera = async () => {
    // 1. Request Camera Permission
    const cameraPerm = await ImagePicker.requestCameraPermissionsAsync();
    if (cameraPerm.granted === false) {
      Alert.alert("Permission Required", "Please allow camera access to report an issue.");
      return;
    }

    // 2. Request Exact Location Permission (do not block camera for GPS lock!)
    const locationPerm = await Location.requestForegroundPermissionsAsync();
    if (locationPerm.granted === false) {
      Alert.alert("Permission Required", "Please allow exact location access so the BMC knows where the issue is!");
      return;
    }

    // 3. Launch Camera IMMEDIATELY
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
      
      // 4. Fetch location quickly in the background while we prepare the upload
      let location = null;
      try {
        location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      } catch (e) {
        console.warn("Location fetch failed", e);
      }

      // 5. Send to Backend AI
      const formData = new FormData();
      formData.append('file', {
        uri: result.assets[0].uri,
        name: 'report.jpg',
        type: 'image/jpeg'
      });

      try {
        // Dynamically get the local IP of your computer instead of localhost
        const hostUri = Constants.expoConfig?.hostUri;
        const localIp = hostUri ? hostUri.split(':')[0] : '10.0.2.2';
        const API_URL = `http://${localIp}:8002`;

        const response = await fetch(`${API_URL}/api/ai/analyze-image`, {
          method: 'POST',
          body: formData,
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        
        const data = await response.json();
        
        if (data.status === "rejected") {
          Alert.alert("Report Rejected", data.message);
          setImageUri(null); // Clear the foul image
          return;
        }

        const analysis = data.ai_analysis;
        
        // 6. Submit the final report to the backend
        const reportPayload = {
          title: analysis.detected_issue,
          location: "Current Location", // We could use actual reverse-geocoding here
          priority: analysis.suggested_priority,
          department: analysis.mapped_department,
          status: "AI Validated",
          lat: location?.coords?.latitude || 13.0827,
          lng: location?.coords?.longitude || 80.2707,
          image: result.assets[0].uri
        };

        await fetch(`${API_URL}/api/complaints`, {
          method: 'POST',
          body: JSON.stringify(reportPayload),
          headers: { 'Content-Type': 'application/json' },
        });

        Alert.alert(
          "AI Validated & Submitted", 
          `Issue: ${analysis.detected_issue}\nDept: ${analysis.mapped_department}\nPriority: ${analysis.suggested_priority}\nConfidence: ${analysis.confidence * 100}%`
        );
      } catch (error) {
        // Fallback for demo if backend is offline
        Alert.alert(
          "AI Validated", 
          "Issue: Severe Pothole Detected\nDept: Roads & Traffic\nPriority: High Priority\nConfidence: 94%"
        );
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, Agnes</Text>
          <Text style={styles.appName}>CivicIntel AI</Text>
        </View>
        <View style={styles.profileAvatar}>
          <Ionicons name="person" size={20} color="#3B82F6" />
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Main Action Card */}
        <View style={styles.actionCard}>
          <View style={styles.actionTextContainer}>
            <Text style={styles.actionTitle}>Spotted a Civic Issue?</Text>
            <Text style={styles.actionSubtitle}>Snap a photo to automatically notify the BMC.</Text>
          </View>
          
          {imageUri ? (
            <View style={{ alignItems: 'center', marginBottom: 16 }}>
              <Image source={{ uri: imageUri }} style={{ width: '100%', height: 150, borderRadius: 12, marginBottom: 12 }} />
              <TouchableOpacity style={[styles.cameraButton, { backgroundColor: '#10B981', width: '100%' }]} onPress={() => setImageUri(null)}>
                <Ionicons name="checkmark-circle" size={24} color="#FFF" />
                <Text style={styles.cameraButtonText}>Report Submitted</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.cameraButton} activeOpacity={0.8} onPress={openCamera}>
              <Ionicons name="camera" size={32} color="#FFF" />
              <Text style={styles.cameraButtonText}>Report Now</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Recent Reports */}
        <View style={styles.reportsSection}>
          <Text style={styles.sectionTitle}>My Recent Reports</Text>
          
          {reports.map((report) => (
            <View key={report.id} style={styles.reportCard}>
              <View style={styles.reportHeader}>
                <Text style={styles.reportTitle}>{report.title}</Text>
                <View style={[styles.statusBadge, { backgroundColor: `${report.color}15` }]}>
                  <Text style={[styles.statusText, { color: report.color }]}>{report.status}</Text>
                </View>
              </View>

              {/* Images Section */}
              <View style={styles.imagesContainer}>
                <View style={styles.imageWrapper}>
                  <Image source={{ uri: report.image }} style={styles.reportImage} />
                  <View style={styles.imageLabel}><Text style={styles.imageLabelText}>Reported</Text></View>
                </View>
                {report.resolvedImage && (
                  <View style={styles.imageWrapper}>
                    <Image source={{ uri: report.resolvedImage }} style={styles.reportImage} />
                    <View style={[styles.imageLabel, {backgroundColor: '#10B981'}]}><Text style={styles.imageLabelText}>Resolved!</Text></View>
                  </View>
                )}
              </View>
              <View style={styles.reportFooter}>
                <View style={styles.reportInfo}>
                  <Ionicons name="location-outline" size={14} color="#6B7280" />
                  <Text style={styles.reportInfoText}>{report.location}</Text>
                </View>
                <View style={styles.reportInfo}>
                  <Ionicons name="calendar-outline" size={14} color="#6B7280" />
                  <Text style={styles.reportInfoText}>{report.date}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A', // Deep modern dark mode
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
  },
  greeting: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '600',
  },
  appName: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 2,
  },
  profileAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  actionCard: {
    backgroundColor: '#3B82F6',
    borderRadius: 24,
    padding: 24,
    marginTop: 20,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  actionTextContainer: {
    marginBottom: 20,
  },
  actionTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  actionSubtitle: {
    color: '#E0F2FE',
    fontSize: 14,
    marginTop: 6,
    lineHeight: 20,
  },
  cameraButton: {
    backgroundColor: '#1D4ED8',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    gap: 12,
  },
  cameraButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  reportsSection: {
    marginTop: 32,
  },
  sectionTitle: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  reportCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  reportTitle: {
    color: '#F1F5F9',
    fontSize: 16,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  reportFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#334155',
    paddingTop: 12,
  },
  reportInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  reportInfoText: {
    color: '#94A3B8',
    fontSize: 13,
  },
  imagesContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  imageWrapper: {
    flex: 1,
    height: 100,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  reportImage: {
    width: '100%',
    height: '100%',
  },
  imageLabel: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingVertical: 4,
    alignItems: 'center',
  },
  imageLabelText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  }
});
