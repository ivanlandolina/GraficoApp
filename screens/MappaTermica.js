import React, { Component } from 'react';
import {
  View, Text, TouchableOpacity, Image, StyleSheet,
  Dimensions, StatusBar,
} from 'react-native';
import BottomNav from '../components/BottomNav';

const { width, height } = Dimensions.get('window');

const C = {
  background:              '#0b1326',
  surfaceContainerHigh:    '#222a3d',
  primary:                 '#aac7ff',
  tertiary:                '#ffb868',
  onSurface:               '#dae2fd',
  onSurfaceVariant:        '#c1c6d7',
  accent:                  '#007AFF',
};

// Coordinate fisse per le città con pin sulla mappa
const PIN_COORDS = {
  Londra:      { top: 0.28, left: 0.22 },
  Manchester:  { top: 0.24, left: 0.21 },
  Edimburgo:   { top: 0.18, left: 0.22 },
  Parigi:      { top: 0.36, left: 0.29 },
  Bordeaux:    { top: 0.47, left: 0.25 },
  Madrid:      { top: 0.54, left: 0.23 },
  Barcellona:  { top: 0.50, left: 0.31 },
  Siviglia:    { top: 0.60, left: 0.20 },
  Lisbona:     { top: 0.57, left: 0.14 },
  Porto:       { top: 0.52, left: 0.14 },
  Bruxelles:   { top: 0.32, left: 0.34 },
  Amsterdam:   { top: 0.29, left: 0.35 },
  Berlino:     { top: 0.30, left: 0.44 },
  Monaco:      { top: 0.38, left: 0.43 },
  Vienna:      { top: 0.38, left: 0.50 },
  Zurigo:      { top: 0.40, left: 0.40 },
  Milano:      { top: 0.43, left: 0.38 },
  Roma:        { top: 0.54, left: 0.42 },
  Napoli:      { top: 0.60, left: 0.44 },
  Palermo:     { top: 0.66, left: 0.43 },
  Atene:       { top: 0.68, left: 0.57 },
  Istanbul:    { top: 0.58, left: 0.67 },
  Varsavia:    { top: 0.28, left: 0.52 },
  Praga:       { top: 0.33, left: 0.46 },
  Budapest:    { top: 0.38, left: 0.53 },
  Bucarest:    { top: 0.44, left: 0.60 },
  Oslo:        { top: 0.14, left: 0.40 },
  Stoccolma:   { top: 0.18, left: 0.48 },
  Copenhagen:  { top: 0.22, left: 0.42 },
  Helsinki:    { top: 0.14, left: 0.58 },
  Mosca:       { top: 0.20, left: 0.72 },
};

export default class MappaTermica extends Component {
  render() {
    const { navigate, activeTab, onTabPress, allCitiesTemps } = this.props;

    // Costruisce i pin dalle città disponibili in allCitiesTemps con coordinate definite
    const pins = Object.keys(allCitiesTemps || {})
      .filter(city => PIN_COORDS[city])
      .map(city => {
        const d = allCitiesTemps[city];
        const tempVal = parseFloat(d.temp);
        const color = tempVal >= 25 ? C.tertiary : tempVal <= 8 ? C.primary : C.onSurface;
        return { name: city, temp: d.temp, color, ...PIN_COORDS[city] };
      });

    // Statistiche in tempo reale
    const temps = Object.values(allCitiesTemps || {})
      .map(d => parseFloat(d.temp)).filter(t => !isNaN(t));
    const maxTemp = temps.length ? Math.max(...temps) : '--';
    const minTemp = temps.length ? Math.min(...temps) : '--';
    const avgHumidity = Object.values(allCitiesTemps || {}).length
      ? Math.round(
          Object.values(allCitiesTemps).reduce((acc, d) => acc + parseFloat(d.humidity || 0), 0)
          / Object.values(allCitiesTemps).length
        )
      : '--';

    return (
      <View style={s.root}>
        <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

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

        {/* Mappa a tutto schermo */}
        <View style={s.mapContainer}>
          <Image
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAECzKpTfz0JO3uTv2PboQBaxjIKdTY9zoACuTd5yomfhWmsc0VwA2H5H5Y2oVt9UxBHHyoufNheTTFUSr0mkU9OOrNjk8LUflN1kwCsLRiTO4fByjfRjhjvjGla9g2lGxoupu3lXIhDWhTM4zPSlyn-zrSlWGKItM4rxipALxZwofl23ykM0nWtsDikUGZaSlAcP_0VJ8eVjFsvlJkJwP8JZ1DRc0ndAWqXI38VkKJ9ZbXlLjLSJrw-wezd9UFjsrG1DQnLrJn9HAF' }}
            style={s.mapImage}
            resizeMode="cover"
          />
          <View style={s.mapOverlay} />

          {/* Pin città */}
          {pins.map(pin => (
            <TouchableOpacity
              key={pin.name}
              style={[s.pin, { top: pin.top * height * 0.65, left: pin.left * (width - 48) }]}
              onPress={() => navigate('dettaglio', { city: pin.name })}
            >
              <View style={[s.pinBubble, { borderColor: pin.color + '40' }]}>
                <Text style={[s.pinTemp, { color: pin.color }]}>{pin.temp}</Text>
              </View>
              <View style={[s.pinDot, { backgroundColor: pin.color, shadowColor: pin.color }]} />
              <Text style={s.pinLabel}>{pin.name}</Text>
            </TouchableOpacity>
          ))}

          {/* Zoom controls */}
          <View style={s.zoomControls}>
            <TouchableOpacity style={s.zoomBtn}><Text style={s.zoomIcon}>+</Text></TouchableOpacity>
            <TouchableOpacity style={s.zoomBtn}><Text style={s.zoomIcon}>−</Text></TouchableOpacity>
            <TouchableOpacity style={[s.zoomBtn, { marginTop: 12 }]}><Text style={s.zoomIcon}>◎</Text></TouchableOpacity>
          </View>

          {/* Pannello analisi */}
          <View style={s.analysisPanel}>
            <View style={s.row}>
              <Text style={{ fontSize: 20, marginRight: 8 }}>🌡</Text>
              <Text style={s.analysisTitle}>Analisi Europa</Text>
            </View>
            <Text style={s.analysisText}>
              Dati in tempo reale per {pins.length} città. Temperature da{' '}
              <Text style={{ color: C.primary, fontWeight: '600' }}>{minTemp}°C</Text> a{' '}
              <Text style={{ color: C.tertiary, fontWeight: '600' }}>{maxTemp}°C</Text>.
            </Text>
            <View style={s.statsRow}>
              <View style={s.statBox}>
                <Text style={s.statLabel}>MAX</Text>
                <Text style={s.statValue}>{maxTemp}°C</Text>
              </View>
              <View style={s.statBox}>
                <Text style={s.statLabel}>MIN</Text>
                <Text style={s.statValue}>{minTemp}°C</Text>
              </View>
              <View style={s.statBox}>
                <Text style={s.statLabel}>UMIDITÀ</Text>
                <Text style={s.statValue}>{avgHumidity}%</Text>
              </View>
            </View>
          </View>

          {/* Legenda termica */}
          <View style={s.legend}>
            <Text style={s.legendTitle}>Intensità Termica</Text>
            <View style={s.legendGradient} />
            <View style={s.legendLabels}>
              <Text style={[s.legendLabel, { color: C.primary }]}>Freddo</Text>
              <Text style={s.legendLabel}>Medio</Text>
              <Text style={[s.legendLabel, { color: C.tertiary }]}>Caldo</Text>
            </View>
          </View>
        </View>

        <BottomNav activeTab={activeTab} onTabPress={onTabPress} />
      </View>
    );
  }
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: C.background },
  header: {
    position: 'absolute', top: 0, left: 0, right: 0, zIndex: 50,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 24, paddingTop: 52, paddingBottom: 16,
    backgroundColor: 'rgba(11,19,38,0.5)',
  },
  headerIcon: { fontSize: 22 },
  headerTitle: { fontSize: 20, fontWeight: '700', color: C.onSurface, marginLeft: 10 },
  iconBtn: { padding: 8, borderRadius: 999 },
  iconBtnText: { fontSize: 18 },
  row: { flexDirection: 'row', alignItems: 'center' },
  mapContainer: { flex: 1 },
  mapImage: { position: 'absolute', width: '100%', height: '100%', opacity: 0.45 },
  mapOverlay: { position: 'absolute', width: '100%', height: '100%', backgroundColor: 'rgba(11,19,38,0.1)' },
  pin: { position: 'absolute', alignItems: 'center' },
  pinBubble: {
    paddingHorizontal: 10, paddingVertical: 4,
    backgroundColor: 'rgba(34,42,61,0.9)',
    borderRadius: 8, borderWidth: 1, marginBottom: 4,
  },
  pinTemp: { fontSize: 13, fontWeight: '700' },
  pinDot: {
    width: 10, height: 10, borderRadius: 5,
    shadowOffset: { width: 0, height: 0 }, shadowRadius: 8, shadowOpacity: 0.8, elevation: 4,
  },
  pinLabel: { fontSize: 9, color: 'rgba(218,226,253,0.7)', textTransform: 'uppercase', letterSpacing: 1, marginTop: 2 },
  zoomControls: { position: 'absolute', right: 16, top: '35%', gap: 6 },
  zoomBtn: { width: 44, height: 44, borderRadius: 10, backgroundColor: 'rgba(34,42,61,0.85)', alignItems: 'center', justifyContent: 'center' },
  zoomIcon: { fontSize: 20, color: C.onSurface, fontWeight: '300' },
  analysisPanel: {
    position: 'absolute', top: 110, left: 16, right: 16,
    backgroundColor: 'rgba(19,27,46,0.85)',
    borderRadius: 20, padding: 18, gap: 10,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)',
  },
  analysisTitle: { fontSize: 17, fontWeight: '700', color: C.onSurface },
  analysisText: { fontSize: 13, color: C.onSurfaceVariant, lineHeight: 18 },
  statsRow: { flexDirection: 'row', gap: 8, marginTop: 4 },
  statBox: { flex: 1, backgroundColor: 'rgba(45,52,73,0.5)', borderRadius: 14, padding: 12 },
  statLabel: { fontSize: 9, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1.5, color: C.onSurfaceVariant, marginBottom: 4 },
  statValue: { fontSize: 18, fontWeight: '700', color: C.onSurface },
  legend: { position: 'absolute', left: 16, bottom: 16, backgroundColor: 'rgba(34,42,61,0.8)', borderRadius: 16, padding: 14, width: 200 },
  legendTitle: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1.5, color: C.onSurfaceVariant, marginBottom: 8 },
  legendGradient: { height: 8, borderRadius: 4, backgroundColor: C.primary },
  legendLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  legendLabel: { fontSize: 10, color: C.onSurfaceVariant },
});
