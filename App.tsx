import AsyncStorage from '@react-native-async-storage/async-storage';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import {
  Alert,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export type WasteCategory =
  | 'Mobile phones'
  | 'Batteries'
  | 'Computers'
  | 'Appliances';

export type RequestStatus = 'Requested' | 'Confirmed' | 'Collected';

export type WasteRequest = {
  id: string;
  category: WasteCategory;
  itemName: string;
  quantity: number;
  address: string;
  pickupDate: string;
  status: RequestStatus;
  createdAt: string;
};

const STORAGE_KEY = '@ewaste_requests';
const CATEGORIES: WasteCategory[] = [
  'Mobile phones',
  'Batteries',
  'Computers',
  'Appliances',
];

export async function loadRequests(): Promise<WasteRequest[]> {
  const stored = await AsyncStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
}

export async function saveRequests(requests: WasteRequest[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
}

export function validateRequest(input: {
  itemName: string;
  quantity: number;
  address: string;
  pickupDate: string;
}): string | null {
  if (!input.itemName.trim()) return 'Enter an item name.';
  if (!Number.isInteger(input.quantity) || input.quantity < 1)
    return 'Quantity must be at least 1.';
  if (!input.address.trim()) return 'Enter a pickup address.';
  if (!input.pickupDate.trim()) return 'Enter a pickup date.';
  return null;
}

function TabButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[styles.tabButton, active && styles.tabButtonActive]}
    >
      <Text style={[styles.tabText, active && styles.tabTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

function RegisterScreen({
  onCreated,
}: {
  onCreated: (request: WasteRequest) => void;
}) {
  const [category, setCategory] = useState<WasteCategory>('Mobile phones');
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [address, setAddress] = useState('');
  const [pickupDate, setPickupDate] = useState('');

  const submit = () => {
    const parsedQuantity = Number(quantity);
    const error = validateRequest({
      itemName,
      quantity: parsedQuantity,
      address,
      pickupDate,
    });
    if (error) {
      Alert.alert('Incomplete details', error);
      return;
    }

    const request: WasteRequest = {
      id: `EW-${Date.now().toString().slice(-8)}`,
      category,
      itemName: itemName.trim(),
      quantity: parsedQuantity,
      address: address.trim(),
      pickupDate,
      status: 'Requested',
      createdAt: new Date().toISOString(),
    };

    onCreated(request);
    setItemName('');
    setQuantity('1');
    setAddress('');
    setPickupDate('');
  };

  return (
    <ScrollView
      contentContainerStyle={styles.screenContent}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Register e-waste</Text>
      <Text style={styles.subtitle}>Choose a category and schedule pickup</Text>

      <Text style={styles.label}>Category</Text>
      <View style={styles.categoryRow}>
        {CATEGORIES.map((option) => (
          <TouchableOpacity
            key={option}
            onPress={() => setCategory(option)}
            style={[
              styles.categoryChip,
              category === option && styles.categoryChipActive,
            ]}
          >
            <Text
              style={[
                styles.categoryText,
                category === option && styles.categoryTextActive,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Item name</Text>
      <TextInput
        value={itemName}
        onChangeText={setItemName}
        placeholder="e.g. Samsung phone"
        style={styles.input}
        placeholderTextColor="#8A978F"
      />

      <Text style={styles.label}>Quantity</Text>
      <TextInput
        value={quantity}
        onChangeText={setQuantity}
        placeholder="1"
        keyboardType="number-pad"
        style={styles.input}
        placeholderTextColor="#8A978F"
      />

      <Text style={styles.label}>Pickup address</Text>
      <TextInput
        value={address}
        onChangeText={setAddress}
        placeholder="House, street, city"
        multiline
        style={[styles.input, styles.textArea]}
        placeholderTextColor="#8A978F"
      />

      <Text style={styles.label}>Preferred pickup date</Text>
      <TextInput
        value={pickupDate}
        onChangeText={setPickupDate}
        placeholder="YYYY-MM-DD"
        style={styles.input}
        placeholderTextColor="#8A978F"
      />

      <TouchableOpacity onPress={submit} style={styles.primaryButton}>
        <Text style={styles.primaryButtonText}>Request pickup</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function RequestsScreen({
  requests,
  onUpdate,
}: {
  requests: WasteRequest[];
  onUpdate: (id: string) => void;
}) {
  return (
    <ScrollView contentContainerStyle={styles.screenContent}>
      <Text style={styles.title}>My requests</Text>
      <Text style={styles.subtitle}>{requests.length} collection requests</Text>

      {requests.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>No requests yet</Text>
          <Text style={styles.emptyText}>
            Register an item to schedule your first pickup.
          </Text>
        </View>
      ) : (
        requests.map((request) => (
          <View key={request.id} style={styles.requestCard}>
            <View style={styles.requestHeader}>
              <View>
                <Text style={styles.requestId}>{request.id}</Text>
                <Text style={styles.requestName}>{request.itemName}</Text>
              </View>
              <View
                style={[
                  styles.statusBadge,
                  request.status === 'Collected' && styles.statusCollected,
                ]}
              >
                <Text style={styles.statusText}>{request.status}</Text>
              </View>
            </View>

            <Text style={styles.requestDetail}>
              {request.category} | Qty: {request.quantity}
            </Text>
            <Text style={styles.requestDetail}>
              Pickup: {request.pickupDate}
            </Text>
            <Text style={styles.requestAddress}>{request.address}</Text>

            {request.status !== 'Collected' && (
              <TouchableOpacity
                onPress={() => onUpdate(request.id)}
                style={styles.secondaryButton}
              >
                <Text style={styles.secondaryButtonText}>
                  Advance status
                </Text>
              </TouchableOpacity>
            )}
          </View>
        ))
      )}
    </ScrollView>
  );
}

function ProfileScreen({ total }: { total: number }) {
  return (
    <ScrollView contentContainerStyle={styles.screenContent}>
      <View style={styles.profileCard}>
        <View style={styles.avatar}><Text style={styles.avatarText}>EW</Text></View>
        <Text style={styles.profileName}>E-Waste User</Text>
        <Text style={styles.profileMeta}>Community recycler</Text>
      </View>

      <Text style={styles.title}>Impact summary</Text>
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{total}</Text>
          <Text style={styles.statLabel}>Requests</Text>
        </View>
        <View style={[styles.statCard, styles.statCardGreen]}>
          <Text style={styles.statNumber}>Local</Text>
          <Text style={styles.statLabel}>Storage</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Responsible recycling</Text>
        <Text style={styles.infoText}>
          Keep batteries separate and remove personal data from devices before
          collection.
        </Text>
      </View>
    </ScrollView>
  );
}

export default function App() {
  const [tab, setTab] = useState<'register' | 'requests' | 'profile'>(
    'register',
  );
  const [requests, setRequests] = useState<WasteRequest[]>([]);

  useEffect(() => {
    loadRequests().then(setRequests).catch(() => setRequests([]));
  }, []);

  const createRequest = async (request: WasteRequest) => {
    const updated = [request, ...requests];
    setRequests(updated);
    await saveRequests(updated);
    setTab('requests');
  };

  const advanceStatus = async (id: string) => {
    const updated = requests.map((request) => {
      if (request.id !== id) return request;
      const status =
        request.status === 'Requested'
          ? 'Confirmed'
          : request.status === 'Confirmed'
            ? 'Collected'
            : 'Collected';
      return { ...request, status } as WasteRequest;
    });
    setRequests(updated);
    await saveRequests(updated);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.appHeader}>
        <Text style={styles.brand}>EcoCollect</Text>
        <View style={styles.headerBadge}><Text style={styles.headerBadgeText}>EW</Text></View>
      </View>

      {tab === 'register' && <RegisterScreen onCreated={createRequest} />}
      {tab === 'requests' && (
        <RequestsScreen requests={requests} onUpdate={advanceStatus} />
      )}
      {tab === 'profile' && <ProfileScreen total={requests.length} />}

      <View style={styles.tabBar}>
        <TabButton
          label="Register"
          active={tab === 'register'}
          onPress={() => setTab('register')}
        />
        <TabButton
          label="Requests"
          active={tab === 'requests'}
          onPress={() => setTab('requests')}
        />
        <TabButton
          label="Profile"
          active={tab === 'profile'}
          onPress={() => setTab('profile')}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F7F5',
    paddingTop: Platform.OS === 'android' ? 24 : 0,
  },
  appHeader: {
    height: 64,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F4F7F5',
  },
  brand: {
    fontSize: 22,
    fontWeight: '800',
    color: '#174D38',
  },
  headerBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#DDF2E6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBadgeText: {
    color: '#174D38',
    fontWeight: '800',
  },
  screenContent: {
    paddingHorizontal: 20,
    paddingBottom: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#18352A',
  },
  subtitle: {
    marginTop: 5,
    marginBottom: 20,
    color: '#738178',
  },
  label: {
    marginBottom: 8,
    marginTop: 12,
    color: '#43564C',
    fontWeight: '700',
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryChip: {
    borderWidth: 1,
    borderColor: '#D8E1DC',
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: '#FFFFFF',
  },
  categoryChipActive: {
    borderColor: '#1F7A50',
    backgroundColor: '#1F7A50',
  },
  categoryText: {
    color: '#647268',
    fontSize: 13,
  },
  categoryTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  input: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: '#D8E1DC',
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    color: '#18352A',
  },
  textArea: {
    minHeight: 82,
    paddingTop: 13,
  },
  primaryButton: {
    height: 54,
    marginTop: 22,
    borderRadius: 12,
    backgroundColor: '#1F7A50',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  tabBar: {
    height: 72,
    paddingHorizontal: 14,
    paddingBottom: 8,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E4EAE6',
  },
  tabButton: {
    flex: 1,
    marginHorizontal: 4,
    marginTop: 8,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabButtonActive: {
    backgroundColor: '#E5F3EA',
  },
  tabText: {
    color: '#7B8981',
    fontWeight: '700',
  },
  tabTextActive: {
    color: '#1F7A50',
  },
  emptyCard: {
    marginTop: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DEE6E1',
    backgroundColor: '#FFFFFF',
    padding: 28,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#18352A',
  },
  emptyText: {
    marginTop: 8,
    textAlign: 'center',
    color: '#738178',
  },
  requestCard: {
    marginBottom: 14,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DEE6E1',
    padding: 16,
  },
  requestHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  requestId: {
    color: '#1F7A50',
    fontSize: 12,
    fontWeight: '800',
  },
  requestName: {
    marginTop: 3,
    color: '#18352A',
    fontSize: 17,
    fontWeight: '800',
  },
  statusBadge: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    backgroundColor: '#FFF1D6',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  statusCollected: {
    backgroundColor: '#DDF2E6',
  },
  statusText: {
    color: '#43564C',
    fontSize: 12,
    fontWeight: '700',
  },
  requestDetail: {
    marginTop: 8,
    color: '#5F7066',
  },
  requestAddress: {
    marginTop: 6,
    color: '#738178',
  },
  secondaryButton: {
    marginTop: 14,
    height: 42,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#BFD7C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#1F7A50',
    fontWeight: '800',
  },
  profileCard: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatar: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: '#DDF2E6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#174D38',
    fontSize: 24,
    fontWeight: '800',
  },
  profileName: {
    marginTop: 12,
    fontSize: 20,
    fontWeight: '800',
    color: '#18352A',
  },
  profileMeta: {
    marginTop: 4,
    color: '#738178',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    marginTop: 10,
    minHeight: 110,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DEE6E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statCardGreen: {
    backgroundColor: '#DDF2E6',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '800',
    color: '#174D38',
  },
  statLabel: {
    marginTop: 6,
    color: '#738178',
  },
  infoCard: {
    marginTop: 18,
    borderRadius: 16,
    backgroundColor: '#174D38',
    padding: 18,
  },
  infoTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  infoText: {
    marginTop: 8,
    color: '#DDEBE3',
    lineHeight: 20,
  },
});
