import React, { Component } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar,
} from 'react-native';
import BottomNav from '../components/BottomNav';

const C = {
  background:              '#0b1326',
  surfaceContainer:        '#171f33',
  surfaceContainerHigh:    '#222a3d',
  surfaceContainerLowest:  '#060e20',
  surfaceVariant:          '#2d3449',
  primary:                 '#aac7ff',
  primaryContainer:        '#3e90ff',
  tertiary:                '#ffb868',
  onSurface:               '#dae2fd',
  onSurfaceVariant:        '#c1c6d7',
  accent:                  '#007AFF',
};

export default class Impostazioni extends Component {
  constructor(props) {
    super(props);
    this.state = {
      unit: 'C',
      notifEstreme: true,
      notifPioggia: false,
    };
  }

  render() {
    const { activeTab, onTabPress } = this.props;
    const { unit, notifEstreme, notifPioggia } = this.state;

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

          <View style={s.pageHeader}>
            <Text style={s.pageTitle}>Impostazioni</Text>
            <Text style={s.pageSubtitle}>Personalizza la tua esperienza con Observatory.</Text>
          </View>

          {/* Unit Switcher */}
          <View style={s.card}>
            <View style={s.cardHeader}>
              <View>
                <Text style={s.cardChip}>MISURAZIONI</Text>
                <Text style={s.cardTitle}>Unità di Temperatura</Text>
              </View>
              <Text style={{ fontSize: 24, opacity: 0.4 }}>🌡</Text>
            </View>
            <View style={s.toggle}>
              <TouchableOpacity
                style={[s.toggleBtn, unit === 'C' && s.toggleBtnActive]}
                onPress={() => this.setState({ unit: 'C' })}
              >
                <Text style={[s.toggleText, unit === 'C' && s.toggleTextActive]}>Celsius</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[s.toggleBtn, unit === 'F' && s.toggleBtnActive]}
                onPress={() => this.setState({ unit: 'F' })}
              >
                <Text style={[s.toggleText, unit === 'F' && s.toggleTextActive]}>Fahrenheit</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Notifications Card */}
          <View style={[s.card, { marginTop: 12 }]}>
            <View style={s.cardHeader}>
              <View>
                <Text style={[s.cardChip, { color: C.tertiary }]}>AVVISI</Text>
                <Text style={s.cardTitle}>Notifiche Push</Text>
              </View>
              <Text style={{ fontSize: 24, opacity: 0.4 }}>🔔</Text>
            </View>

            <TouchableOpacity
              style={s.notifRow}
              onPress={() => this.setState(prev => ({ notifEstreme: !prev.notifEstreme }))}
            >
              <View style={s.row}>
                <Text style={{ fontSize: 18, marginRight: 10 }}>⚠️</Text>
                <Text style={s.notifLabel}>Temperature Estreme</Text>
              </View>
              <View style={[s.switchTrack, notifEstreme && s.switchTrackOn]}>
                <View style={[s.switchThumb, notifEstreme && s.switchThumbOn]} />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={s.notifRow}
              onPress={() => this.setState(prev => ({ notifPioggia: !prev.notifPioggia }))}
            >
              <View style={s.row}>
                <Text style={{ fontSize: 18, marginRight: 10 }}>☂️</Text>
                <Text style={s.notifLabel}>Allerta Pioggia</Text>
              </View>
              <View style={[s.switchTrack, notifPioggia && s.switchTrackOn]}>
                <View style={[s.switchThumb, notifPioggia && s.switchThumbOn]} />
              </View>
            </TouchableOpacity>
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
  pageHeader: { marginBottom: 28 },
  pageTitle: { fontSize: 28, fontWeight: '800', color: C.onSurface, letterSpacing: -0.5, marginBottom: 8 },
  pageSubtitle: { fontSize: 14, color: C.onSurfaceVariant, lineHeight: 20 },
  card: { backgroundColor: C.surfaceContainerHigh, borderRadius: 20, padding: 24 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  cardChip: {
    fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 2,
    color: C.primaryContainer, marginBottom: 4,
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: C.onSurface },
  toggle: {
    flexDirection: 'row', backgroundColor: C.surfaceContainerLowest,
    borderRadius: 999, padding: 4, alignSelf: 'flex-start',
  },
  toggleBtn: { paddingHorizontal: 24, paddingVertical: 10, borderRadius: 999 },
  toggleBtnActive: { backgroundColor: C.primaryContainer },
  toggleText: { fontSize: 14, fontWeight: '700', color: 'rgba(218,226,253,0.5)' },
  toggleTextActive: { color: '#001b3e' },
  notifRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: C.surfaceContainer, borderRadius: 12, padding: 14, marginBottom: 8,
  },
  notifLabel: { fontSize: 14, color: C.onSurface },
  switchTrack: {
    width: 48, height: 24, borderRadius: 12,
    backgroundColor: C.surfaceVariant, justifyContent: 'center', paddingHorizontal: 4,
  },
  switchTrackOn: { backgroundColor: C.primaryContainer },
  switchThumb: { width: 16, height: 16, borderRadius: 8, backgroundColor: C.onSurfaceVariant },
  switchThumbOn: { backgroundColor: '#001b3e', alignSelf: 'flex-end' },
});
