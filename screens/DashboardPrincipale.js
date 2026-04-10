import React, { Component } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  Image, StyleSheet, Dimensions, StatusBar, Modal, TextInput,
} from 'react-native';
import BottomNav from '../components/BottomNav';

const { width } = Dimensions.get('window');

const C = {
  background:               '#0b1326',
  surfaceContainer:         '#171f33',
  surfaceContainerLow:      '#131b2e',
  surfaceContainerHigh:     '#222a3d',
  surfaceContainerHighest:  '#2d3449',
  primary:                  '#aac7ff',
  primaryContainer:         '#3e90ff',
  tertiary:                 '#ffb868',
  onSurface:                '#dae2fd',
  onSurfaceVariant:         '#c1c6d7',
  accent:                   '#007AFF',
};

const CHART_H = 120;

export default class DashboardPrincipale extends Component {
  constructor(props) {
    super(props);
    this.state = { editModal: false, searchQuery: '' };
  }

  render() {
    const { navigate, activeTab, onTabPress, weatherData, allCitiesTemps, favoriteCities, toggleFavorite } = this.props;
    const { editModal, searchQuery } = this.state;

    // Hottest / coldest tra le 52 città
    const allEntries = Object.entries(allCitiesTemps || {})
      .map(([name, d]) => ({ name, tempVal: parseFloat(d.temp), ...d }))
      .filter(e => !isNaN(e.tempVal));
    const sorted = allEntries.slice().sort((a, b) => b.tempVal - a.tempVal);
    const hottest = sorted[0]              || { name: '--', temp: '--°', condition: '--', emoji: '🌡' };
    const coldest = sorted[sorted.length - 1] || { name: '--', temp: '--°', condition: '--', emoji: '❄️' };

    // Città preferite con dati completi
    const cities = (favoriteCities || []).map(key => ({
      city:      key,
      country:   (weatherData[key] && weatherData[key].country)   || '--',
      condition: (weatherData[key] && weatherData[key].condition) || '...',
      temp:      (weatherData[key] && weatherData[key].temp)      || '...',
      emoji:     (weatherData[key] && weatherData[key].emoji)     || '🌡',
    }));

    // Barre grafico da Roma o fallback
    const bars = (weatherData['Roma'] && weatherData['Roma'].barPoints)
      || [0.40, 0.55, 0.45, 0.65, 0.80, 0.70, 0.50];

    // Per il modal: non-preferiti filtrati dalla ricerca
    const query = searchQuery.trim().toLowerCase();
    const nonFavsFiltered = query.length < 2
      ? []
      : Object.entries(allCitiesTemps || {})
          .filter(([name]) => !(favoriteCities || []).includes(name))
          .filter(([name]) => name.toLowerCase().includes(query))
          .map(([name, d]) => ({ name, tempVal: parseFloat(d.temp), ...d }))
          .filter(e => !isNaN(e.tempVal))
          .sort((a, b) => b.tempVal - a.tempVal);

    return (
      <View style={s.root}>
        <StatusBar barStyle="light-content" backgroundColor={C.background} />

        {/* Header */}
        <View style={s.header}>
          <View style={s.row}>
            <Text style={s.headerIcon}>🌫</Text>
            <Text style={s.headerTitle}>Observatory</Text>
          </View>
          <View style={s.row}>
            <TouchableOpacity style={s.iconBtn}>
              <Text style={s.iconBtnText}>🔍</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[s.iconBtn, { marginLeft: 4 }]}>
              <Text style={[s.iconBtnText, { color: C.accent }]}>📍</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>

          {/* Hero: più caldo / più freddo tra 52 città */}
          <View style={s.heroRow}>
            <View style={[s.heroCard, { marginRight: 8 }]}>
              <Text style={[s.heroLabel, { color: C.tertiary }]}>Punto più caldo</Text>
              <Text style={s.heroCity}>{hottest.name}</Text>
              <Text style={s.heroCondition}>{hottest.condition}</Text>
              <View style={s.row}>
                <Text style={[s.heroTemp, { color: C.tertiary }]}>{hottest.temp}</Text>
                <Text style={[s.heroDeg, { color: C.tertiary + '99' }]}>C</Text>
              </View>
            </View>

            <View style={[s.heroCard, { marginLeft: 8 }]}>
              <Text style={[s.heroLabel, { color: C.primary }]}>Punto più freddo</Text>
              <Text style={s.heroCity}>{coldest.name}</Text>
              <Text style={s.heroCondition}>{coldest.condition}</Text>
              <View style={s.row}>
                <Text style={[s.heroTemp, { color: C.primary }]}>{coldest.temp}</Text>
                <Text style={[s.heroDeg, { color: C.primary + '99' }]}>C</Text>
              </View>
            </View>
          </View>

          {/* Città Preferite */}
          <View style={s.section}>
            <View style={s.sectionHeader}>
              <Text style={s.sectionTitle}>Città Preferite</Text>
              <TouchableOpacity onPress={() => this.setState({ editModal: true })}>
                <Text style={s.sectionAction}>MODIFICA</Text>
              </TouchableOpacity>
            </View>

            <View style={s.citiesGrid}>
              {cities.map(item => (
                <TouchableOpacity
                  key={item.city}
                  style={s.cityCard}
                  onPress={() => navigate('dettaglio', { city: item.city })}
                >
                  <View style={s.cityLeft}>
                    <View style={s.cityIconWrap}>
                      <Text style={{ fontSize: 20 }}>{item.emoji}</Text>
                    </View>
                    <View>
                      <Text style={s.cityName}>{item.city}</Text>
                      <Text style={s.cityMeta}>{item.country} • {item.condition}</Text>
                    </View>
                  </View>
                  <Text style={s.cityTemp}>{item.temp}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Grafico tendenza */}
          <View style={s.chartCard}>
            <View style={s.chartHeader}>
              <Text style={s.chartTitle}>Tendenza Media Europea</Text>
              <View style={s.row}>
                <View style={[s.dot, { backgroundColor: C.primary }]} />
                <Text style={s.legendText}>PROSSIME 24H</Text>
              </View>
            </View>
            <View style={s.chartBars}>
              {bars.slice(0, 7).map((h, i) => (
                <View key={i} style={[s.bar, {
                  height: CHART_H * h,
                  backgroundColor: `rgba(170,199,255,${0.2 + h * 0.4})`,
                }]} />
              ))}
            </View>
          </View>

          {/* Mini Mappa */}
          <View style={s.mapCard}>
            <Image
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCoUhlupYhGGoTqeRja1mJeZOfi6zv0YtUUU1OzV6PKquMRDMzDXo8_f3TPHyKUoh-ociDeIXS3JRpHc1L05rw60JSKbJO6Y-rzDW-CQho_wtKNR3_a3_Syy6lo9gJ3UpvJ8riOCyfzW5bmYwl48mQIHgLPh6I1LoBEAC26QAHhbefu240Bjcl8Ma5s8f8uepSF-wc62b8Ej93C6yJ0LcXWpHmcwnCJ26eZDKAi_Qqit71BHnw4HcS6C5j98KsTYQdEFgP9gqdJmltq' }}
              style={s.mapImage}
              resizeMode="cover"
            />
            <View style={s.mapBadges}>
              <View style={s.badgePrimary}><Text style={s.badgePrimaryText}>Satellite</Text></View>
              <View style={s.badgeSecondary}><Text style={s.badgeSecondaryText}>Temperature</Text></View>
            </View>
            <View style={s.mapFooter}>
              <Text style={s.mapFooterTitle}>Copertura Nuvolosa Attuale</Text>
              <View style={s.progressTrack}>
                <View style={[s.progressFill, { width: '65%' }]} />
              </View>
              <View style={s.progressLabels}>
                <Text style={s.progressLabel}>Bassa</Text>
                <Text style={[s.progressLabel, { color: C.primary, fontWeight: '700' }]}>65% Media</Text>
                <Text style={s.progressLabel}>Elevata</Text>
              </View>
            </View>
          </View>

          {/* Stats */}
          <View style={s.statsRow}>
            <View style={[s.statChip, { marginRight: 8 }]}>
              <Text style={s.statLabel}>UMIDITÀ ROMA</Text>
              <View style={s.row}>
                <Text style={[s.statEmoji, { color: C.primary }]}>💧</Text>
                <Text style={s.statValue}>{weatherData['Roma'] ? weatherData['Roma'].humidity : '--'}</Text>
              </View>
            </View>
            <View style={[s.statChip, { marginLeft: 8 }]}>
              <Text style={s.statLabel}>VENTO ROMA</Text>
              <View style={s.row}>
                <Text style={[s.statEmoji, { color: C.tertiary }]}>🌬</Text>
                <Text style={s.statValue}>{weatherData['Roma'] ? weatherData['Roma'].wind : '--'}</Text>
              </View>
            </View>
          </View>

          <View style={{ height: 120 }} />
        </ScrollView>

        <BottomNav activeTab={activeTab} onTabPress={onTabPress} />

        {/* ── Modal modifica preferiti ── */}
        <Modal
          visible={editModal}
          animationType="slide"
          onRequestClose={() => this.setState({ editModal: false })}
        >
          <View style={s.modalRoot}>
            <StatusBar barStyle="light-content" backgroundColor={C.background} />

            {/* Modal header */}
            <View style={s.modalHeader}>
              <Text style={s.modalTitle}>Modifica Preferite</Text>
              <TouchableOpacity onPress={() => this.setState({ editModal: false })} style={s.modalCloseBtn}>
                <Text style={s.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={s.modalScroll} contentContainerStyle={s.modalScrollContent} showsVerticalScrollIndicator={false}>

              {/* Sezione preferiti attuali */}
              <Text style={s.modalSection}>Le tue preferite · {(favoriteCities || []).length}</Text>
              {(favoriteCities || []).map(city => {
                const d = allCitiesTemps[city] || {};
                return (
                  <View key={city} style={s.modalCityRow}>
                    <Text style={s.modalCityEmoji}>{d.emoji || '🌡'}</Text>
                    <View style={s.modalCityInfo}>
                      <Text style={s.modalCityName}>{city}</Text>
                      <Text style={s.modalCityCountry}>{d.country || '--'}</Text>
                    </View>
                    <Text style={s.modalCityTemp}>{d.temp || '--°'}</Text>
                    <TouchableOpacity
                      style={s.modalBtnRemove}
                      onPress={() => toggleFavorite(city)}
                    >
                      <Text style={s.modalBtnRemoveText}>✕ Rimuovi</Text>
                    </TouchableOpacity>
                  </View>
                );
              })}

              {/* Sezione aggiungi città */}
              <Text style={[s.modalSection, { marginTop: 28 }]}>Aggiungi una città</Text>
              <View style={s.modalSearchBar}>
                <Text style={s.modalSearchIcon}>🔍</Text>
                <TextInput
                  style={s.modalSearchInput}
                  placeholder="Cerca una città..."
                  placeholderTextColor="rgba(193,198,215,0.4)"
                  value={searchQuery}
                  onChangeText={text => this.setState({ searchQuery: text })}
                  autoCorrect={false}
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => this.setState({ searchQuery: '' })}>
                    <Text style={s.modalSearchClear}>✕</Text>
                  </TouchableOpacity>
                )}
              </View>
              {searchQuery.trim().length >= 2 && nonFavsFiltered.length === 0 && (
                <Text style={s.modalNoResults}>Nessuna città trovata</Text>
              )}
              {nonFavsFiltered.map(city => (
                <View key={city.name} style={s.modalCityRow}>
                  <Text style={s.modalCityEmoji}>{city.emoji || '🌡'}</Text>
                  <View style={s.modalCityInfo}>
                    <Text style={s.modalCityName}>{city.name}</Text>
                    <Text style={s.modalCityCountry}>{city.country || '--'}</Text>
                  </View>
                  <Text style={s.modalCityTemp}>{city.temp}</Text>
                  <TouchableOpacity
                    style={s.modalBtnAdd}
                    onPress={() => {
                      toggleFavorite(city.name);
                      this.setState({ searchQuery: '' });
                    }}
                  >
                    <Text style={s.modalBtnAddText}>+ Aggiungi</Text>
                  </TouchableOpacity>
                </View>
              ))}

              <View style={{ height: 60 }} />
            </ScrollView>
          </View>
        </Modal>
      </View>
    );
  }
}

const CARD_W = (width - 52) / 2;

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.background },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 24, paddingTop: 52, paddingBottom: 16,
    backgroundColor: 'rgba(11,19,38,0.6)',
  },
  headerIcon: { fontSize: 26 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: C.onSurface, letterSpacing: -0.5, marginLeft: 10 },
  iconBtn: { padding: 8, borderRadius: 999 },
  iconBtnText: { fontSize: 18, color: C.onSurface },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 16 },

  heroRow: { flexDirection: 'row', marginBottom: 24 },
  heroCard: { flex: 1, backgroundColor: C.surfaceContainerHigh, borderRadius: 16, padding: 20 },
  heroLabel: { fontSize: 9, textTransform: 'uppercase', letterSpacing: 1.5, marginBottom: 8 },
  heroCity: { fontSize: 22, fontWeight: '800', color: C.onSurface, marginBottom: 4 },
  heroCondition: { fontSize: 11, color: C.onSurfaceVariant, marginBottom: 14 },
  heroTemp: { fontSize: 40, fontWeight: '300' },
  heroDeg: { fontSize: 18, marginBottom: 6, marginLeft: 2 },

  section: { marginBottom: 24 },
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: 14, paddingHorizontal: 2,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: C.onSurface },
  sectionAction: { fontSize: 11, fontWeight: '700', color: C.primary },

  citiesGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  cityCard: {
    width: CARD_W, backgroundColor: 'rgba(45,52,73,0.4)',
    borderRadius: 16, padding: 14, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between',
  },
  cityLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  cityIconWrap: {
    width: 42, height: 42, borderRadius: 999,
    backgroundColor: C.surfaceContainerHighest, alignItems: 'center', justifyContent: 'center',
  },
  cityName: { fontSize: 14, fontWeight: '700', color: C.onSurface },
  cityMeta: { fontSize: 10, color: C.onSurfaceVariant },
  cityTemp: { fontSize: 20, fontWeight: '700', color: C.onSurface },

  chartCard: { backgroundColor: C.surfaceContainerLow, borderRadius: 16, padding: 20, marginBottom: 24 },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  chartTitle: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1.5, color: C.onSurfaceVariant },
  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 6 },
  legendText: { fontSize: 9, color: C.onSurfaceVariant, fontWeight: '600' },
  chartBars: { height: CHART_H, flexDirection: 'row', alignItems: 'flex-end', gap: 4 },
  bar: { flex: 1, borderRadius: 4 },

  mapCard: { borderRadius: 16, overflow: 'hidden', height: 260, marginBottom: 16, backgroundColor: C.surfaceContainerHighest },
  mapImage: { position: 'absolute', width: '100%', height: '100%', opacity: 0.6 },
  mapBadges: { position: 'absolute', top: 14, left: 14, flexDirection: 'row', gap: 8 },
  badgePrimary: {
    paddingHorizontal: 12, paddingVertical: 4, borderRadius: 999,
    backgroundColor: 'rgba(170,199,255,0.15)', borderWidth: 1, borderColor: 'rgba(170,199,255,0.2)',
  },
  badgePrimaryText: { fontSize: 9, fontWeight: '700', textTransform: 'uppercase', color: C.primary },
  badgeSecondary: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 999, backgroundColor: 'rgba(19,27,46,0.8)' },
  badgeSecondaryText: { fontSize: 9, fontWeight: '700', textTransform: 'uppercase', color: C.onSurfaceVariant },
  mapFooter: { position: 'absolute', bottom: 14, left: 14, right: 14, backgroundColor: 'rgba(45,52,73,0.55)', borderRadius: 12, padding: 14 },
  mapFooterTitle: { fontSize: 11, fontWeight: '700', color: C.onSurface, marginBottom: 8 },
  progressTrack: { height: 6, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 999, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: C.primary, borderRadius: 999 },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  progressLabel: { fontSize: 9, color: C.onSurfaceVariant },

  statsRow: { flexDirection: 'row', marginBottom: 24 },
  statChip: { flex: 1, backgroundColor: C.surfaceContainer, borderRadius: 16, padding: 16 },
  statLabel: { fontSize: 9, fontWeight: '700', color: C.onSurfaceVariant, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 },
  statEmoji: { fontSize: 16, marginRight: 6 },
  statValue: { fontSize: 20, fontWeight: '700', color: C.onSurface },

  row: { flexDirection: 'row', alignItems: 'center' },

  // ── Modal ────────────────────────────────────────────────
  modalRoot: { flex: 1, backgroundColor: C.background },
  modalHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 24, paddingTop: 52, paddingBottom: 16,
    backgroundColor: C.background,
    borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  modalTitle: { fontSize: 20, fontWeight: '800', color: C.onSurface },
  modalCloseBtn: { padding: 8, borderRadius: 999, backgroundColor: C.surfaceContainerHigh },
  modalCloseText: { fontSize: 14, color: C.onSurfaceVariant, fontWeight: '700' },
  modalScroll: { flex: 1 },
  modalScrollContent: { paddingHorizontal: 20, paddingTop: 24 },
  modalSection: {
    fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 2,
    color: C.onSurfaceVariant, marginBottom: 12,
  },
  modalCityRow: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.surfaceContainerHigh,
    borderRadius: 14, padding: 14, marginBottom: 8,
    gap: 10,
  },
  modalCityEmoji: { fontSize: 22 },
  modalCityInfo: { flex: 1 },
  modalCityName: { fontSize: 16, fontWeight: '700', color: C.onSurface },
  modalCityCountry: { fontSize: 11, color: C.onSurfaceVariant, marginTop: 2 },
  modalCityTemp: { fontSize: 18, fontWeight: '700', color: C.onSurface, marginRight: 8 },
  modalBtnRemove: {
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8,
    backgroundColor: 'rgba(255,80,80,0.15)',
  },
  modalBtnRemoveText: { fontSize: 11, fontWeight: '700', color: '#ff6b6b' },
  modalBtnAdd: {
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8,
    backgroundColor: 'rgba(62,144,255,0.2)',
  },
  modalBtnAddText: { fontSize: 11, fontWeight: '700', color: C.primaryContainer },
  modalSearchBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: C.surfaceContainerHigh,
    borderRadius: 14, paddingHorizontal: 14, height: 50, marginBottom: 12,
  },
  modalSearchIcon: { fontSize: 16, marginRight: 10 },
  modalSearchInput: { flex: 1, fontSize: 15, color: C.onSurface },
  modalSearchClear: { fontSize: 14, color: C.onSurfaceVariant, padding: 4 },
  modalNoResults: { fontSize: 13, color: C.onSurfaceVariant, textAlign: 'center', paddingVertical: 16 },
});
