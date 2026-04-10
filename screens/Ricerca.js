import React, { Component } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  TextInput, Image, StyleSheet, Dimensions, StatusBar,
} from 'react-native';
import BottomNav from '../components/BottomNav';
import { CITY_IMAGES } from '../data/cityImages.js';

const { width } = Dimensions.get('window');

const C = {
  background: '#0b1326',
  surfaceContainerHigh: '#222a3d',
  surfaceContainerHighest: '#2d3449',
  primary: '#aac7ff',
  primaryContainer: '#3e90ff',
  tertiary: '#ffb868',
  onSurface: '#dae2fd',
  onSurfaceVariant: '#c1c6d7',
  accent: '#007AFF',
};


const COUNTRY_NAMES = {
  IT: 'Italia',
  FR: 'Francia',
  DE: 'Germania',
  GB: 'Gran Bretagna',
  ES: 'Spagna',
  PT: 'Portogallo',
  NL: 'Paesi Bassi',
  BE: 'Belgio',
  AT: 'Austria',
  CH: 'Svizzera',
  SE: 'Svezia',
  NO: 'Norvegia',
  FI: 'Finlandia',
  DK: 'Danimarca',
  IE: 'Irlanda',
  PL: 'Polonia',
  HU: 'Ungheria',
  CZ: 'Repubblica Ceca',
  RO: 'Romania',
  BG: 'Bulgaria',
  GR: 'Grecia',
  TR: 'Turchia',
  UA: 'Ucraina',
  RU: 'Russia',
};

const CITY_W = width - 40;

export default class Ricerca extends Component {
  render() {
    const { navigate, activeTab, onTabPress, weatherData } = this.props;

    const cities = Object.keys(weatherData || {}).map(key => ({
      name: key,
      country: COUNTRY_NAMES[(weatherData[key] && weatherData[key].country)] || weatherData[key].country,
      temp: weatherData[key].temp,
      condition: weatherData[key].condition,
      image: CITY_IMAGES[key] || CITY_IMAGES['Roma'],
    }));

    return (
      <View style={s.root}>
        <StatusBar barStyle="light-content" backgroundColor={C.background} />

        {/* Header */}
        <View style={s.header}>
          <View style={s.row}>
            <Text style={s.headerIcon}>🌫</Text>
            <Text style={s.headerTitle}>Observatory</Text>
          </View>
          <TouchableOpacity style={s.iconBtn}>
            <Text style={[s.iconBtnText, { color: C.accent }]}>📍</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>

          {/* Sezione ricerca */}
          <View style={s.searchSection}>
            <Text style={s.pageTitle}>Esplora l'Europa</Text>
            <Text style={s.pageSubtitle}>Trova la tua prossima destinazione o monitora le tue città preferite.</Text>
            <View style={s.searchBar}>
              <Text style={s.searchIcon}>🔍</Text>
              <TextInput
                style={s.searchInput}
                placeholder="Cerca una città (es. Milano, Parigi, Berlino...)"
                placeholderTextColor="rgba(193,198,215,0.4)"
              />
            </View>
          </View>

          {/* Città caricate */}
          <View style={s.recentSection}>
            <View style={s.sectionHeader}>
              <Text style={s.sectionTitle}>Città Monitorate</Text>
              <Text style={s.sectionAction}>{cities.length} città</Text>
            </View>

            <View style={s.citiesGrid}>
              {cities.map(city => (
                <TouchableOpacity
                  key={city.name}
                  style={s.cityCard}
                  onPress={() => navigate('dettaglio', { city: city.name })}
                >
                  <Image source={{ uri: city.image }} style={s.cityImage} resizeMode="cover" />
                  <View style={s.cityOverlay} />
                  <View style={s.cityContent}>
                    <View>
                      <Text style={s.cityCountry}>{city.country}</Text>
                      <Text style={s.cityName}>{city.name}</Text>
                    </View>
                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={s.cityTemp}>{city.temp}</Text>
                      <Text style={s.cityCondition}>{city.condition}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={{ height: 100 }} />
        </ScrollView>

        <BottomNav activeTab={activeTab} onTabPress={onTabPress} />
      </View>
    );
  }
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 24, paddingTop: 52, paddingBottom: 16,
    backgroundColor: 'rgba(11,19,38,0.6)',
  },
  headerIcon: { fontSize: 22 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: C.onSurface, marginLeft: 10 },
  iconBtn: { padding: 8, borderRadius: 999 },
  iconBtnText: { fontSize: 18, color: C.onSurface },
  row: { flexDirection: 'row', alignItems: 'center' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 20 },
  searchSection: { marginBottom: 28 },
  pageTitle: { fontSize: 28, fontWeight: '800', color: C.onSurface, letterSpacing: -0.5, marginBottom: 8 },
  pageSubtitle: { fontSize: 14, color: C.onSurfaceVariant, marginBottom: 20, lineHeight: 20 },
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(45,52,73,0.4)',
    borderRadius: 16, paddingHorizontal: 16, height: 56,
  },
  searchIcon: { fontSize: 18, marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16, color: C.onSurface },
  recentSection: { marginTop: 0 },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16,
  },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: C.onSurface },
  sectionAction: { fontSize: 13, fontWeight: '700', color: C.primary },
  citiesGrid: { gap: 12 },
  cityCard: { width: CITY_W, height: 160, borderRadius: 16, overflow: 'hidden' },
  cityImage: { position: 'absolute', width: '100%', height: '100%' },
  cityOverlay: {
    position: 'absolute', bottom: 0, left: 0, right: 0, height: '80%',
    backgroundColor: 'rgba(11,19,38,0.7)',
  },
  cityContent: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', padding: 20,
  },
  cityCountry: {
    fontSize: 10, fontWeight: '700', textTransform: 'uppercase',
    letterSpacing: 2, color: 'rgba(170,199,255,0.8)', marginBottom: 4,
  },
  cityName: { fontSize: 24, fontWeight: '800', color: C.onSurface },
  cityTemp: { fontSize: 28, fontWeight: '700', color: C.onSurface },
  cityCondition: { fontSize: 9, fontWeight: '700', textTransform: 'uppercase', color: C.onSurfaceVariant },
});
