import React, { Component } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  Image, StyleSheet, Dimensions, StatusBar,
} from 'react-native';
import Svg, { Path, Defs, LinearGradient as SvgGrad, Stop, Circle } from 'react-native-svg';
import BottomNav from '../components/BottomNav';
import { CITY_IMAGES } from '../data/cityImages.js';

const { width } = Dimensions.get('window');

const C = {
  background:              '#0b1326',
  surfaceContainer:        '#171f33',
  surfaceContainerLow:     '#131b2e',
  surfaceContainerHigh:    '#222a3d',
  surfaceContainerHighest: '#2d3449',
  primary:                 '#aac7ff',
  primaryContainer:        '#3e90ff',
  tertiary:                '#ffb868',
  onSurface:               '#dae2fd',
  onSurfaceVariant:        '#c1c6d7',
  accent:                  '#007AFF',
};

// Immagini statiche per città conosciute
// const CITY_IMAGES = {
//   Roma:    'https://lh3.googleusercontent.com/aida-public/-gdHQdTIgVtczpT4YTIy0PNGnQtS7F1nn_8vZhQcDB6U7NjFEqhRAC85T7oNBpmvaWx3AU0kcQx5Q62BBFRiSxhmCCt9RYmoYrn8pY3dSFoof7KhIBj8JM03eT1sKjTA9LNCasGCIFoKPgqrv-myhijfwatp0o09QBeiKEzhUqZdhSFbcKlAfUs6oSReeTd4yfCYNQcMlfSjw82P_foWBsJcVDNITqijqxEPW9trW',
//   Milano:  'https://lh3.googleusercontent.com/aida-public/AB6AXuAQrpIWEGoltYa4z7YF14ZSELZaJHKVIvTJyTZy_V54COb5B_UULsOuoaud9X7brk3Hzlv6oLvNNhbijHXtW5de7NDY_pllZz8-M-M_ZycGDnqePB-9BKy2ZaC6r4_-ligiovcvrDQzuEs6cfGR5EmfkB79Ep7vyBBCJDw0hI0d_bKMpaBtBttZIFbhwGEkthv4kjpxyd038PJbULOrq9fPnQi2mGxeTkp5FAsfexcJJMJ-O5acX1hvrOlpChUapnbZ191WJ62Cgllh',
//   Parigi:  'https://lh3.googleusercontent.com/aida-public/AB6AXuAnCDbEVt_pdRn_vsiNV3tuLFyIjUs_UooCVemAKAa66gzi_9m28lIVfufLC6CJa7LSYYZSdbhMRrZM4-T-pSji5x2VLQ0QwqmAcvVj0KCAe4DHG5gBxJfe0JIaKvMTpZ1GPYxLUXBCMJznG_XlbT5WwCOhODzjxQoL2mrQXe81AtH03ExABZdXlfbWSaNW47ej0d5E3z0O7AvLJnfNNJ3F3sv-lbeJ9SaRdJo2smKkPJ71gqYjJ3D2rvDm61YpKKRtV1MN4KglNuDa',
//   Berlino: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPo2RET6QTDyEmJsnp_tucSCYRqvbacPOwZhrWnFeA0I5OgcJmYQKhZC-tAfqA39E7KZOUYuqfOnv1YmzHeQBoImUxvElnRcPmnNOsq9TPEm5fzYA7dNdJ4dCY41JCSDb2Inzc-ZTwJWf83ba0o3lcedNosOyWCZaoyhjqgZouyWJ95kePG8_ZnMEWwyR9vDzw6aWt80afKT_csngGjpauzcEYtgQr9ZlrE91aiLrS-8dbOSeZIomD9WrCYaIeLN8rhprQEh1qWr6p',
//   Londra:  'https://lh3.googleusercontent.com/aida-public/AB6AXuAQrpIWEGoltYa4z7YF14ZSELZaJHKVIvTJyTZy_V54COb5B_UULsOuoaud9X7brk3Hzlv6oLvNNhbijHXtW5de7NDY_pllZz8-M-M_ZycGDnqePB-9BKy2ZaC6r4_-ligiovcvrDQzuEs6cfGR5EmfkB79Ep7vyBBCJDw0hI0d_bKMpaBtBttZIFbhwGEkthv4kjpxyd038PJbULOrq9fPnQi2mGxeTkp5FAsfexcJJMJ-O5acX1hvrOlpChUapnbZ191WJ62Cgllh',
//   Madrid:  'https://lh3.googleusercontent.com/aida-public/AB6AXuBPo2RET6QTDyEmJsnp_tucSCYRqvbacPOwZhrWnFeA0I5OgcJmYQKhZC-tAfqA39E7KZOUYuqfOnv1YmzHeQBoImUxvElnRcPmnNOsq9TPEm5fzYA7dNdJ4dCY41JCSDb2Inzc-ZTwJWf83ba0o3lcedNosOyWCZaoyhjqgZouyWJ95kePG8_ZnMEWwyR9vDzw6aWt80afKT_csngGjpauzcEYtgQr9ZlrE91aiLrS-8dbOSeZIomD9WrCYaIeLN8rhprQEh1qWr6p',
// };

const CHART_H = 140;

export default class DettaglioCitta extends Component {
  render() {
    const { goBack, activeTab, onTabPress, weatherData, city = 'Roma' } = this.props; // navigate non usato in questa schermata
    const data = (weatherData && weatherData[city]) || weatherData['Roma'] || {};
    const image = CITY_IMAGES[city];

    const chartW = width - 40;
    const chartPoints = data.chartPoints || [0.8, 0.75, 0.6, 0.4, 0.25, 0.2, 0.3, 0.55, 0.7, 0.85, 0.9];
    const pts = chartPoints.map((h, i) => ({
      x: (i / (chartPoints.length - 1)) * chartW,
      y: h * CHART_H,
    }));
    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
    const areaPath = linePath + ` L${chartW},${CHART_H} L0,${CHART_H} Z`;

    const hourly = data.hourly || [];
    const weekly = data.weekly || [];

    return (
      <View style={s.root}>
        <StatusBar barStyle="light-content" backgroundColor={C.background} />

        {/* Header */}
        <View style={s.header}>
          <TouchableOpacity style={s.backBtn} onPress={goBack}>
            <Text style={s.backIcon}>←</Text>
          </TouchableOpacity>
          <View style={s.row}>
            <Text style={s.headerIcon}>🌫</Text>
            <Text style={s.headerTitle}>Observatory</Text>
          </View>
          <View style={s.row}>
            <Text style={s.cityTag}>{city.toUpperCase()}, {data.country || '--'}</Text>
            <TouchableOpacity style={s.iconBtn}>
              <Text style={[s.iconBtnText, { color: C.accent }]}>📍</Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView style={s.scroll} contentContainerStyle={s.scrollContent} showsVerticalScrollIndicator={false}>

          {/* Hero */}
          <View style={s.hero}>
            <Image source={{ uri: image }} style={s.heroImage} resizeMode="cover" />
            <View style={s.heroOverlay} />
            <View style={s.heroContent}>
              <View style={s.conditionBadge}>
                <Text style={{ fontSize: 14, marginRight: 6 }}>{data.emoji || '🌡'}</Text>
                <Text style={s.conditionText}>{data.condition || '--'}</Text>
              </View>
              <Text style={s.heroTemp}>{data.temp || '--°'}</Text>
              <Text style={s.heroSub}>
                Percepiti {data.feels || '--'} • Max {data.max || '--'} Min {data.min || '--'}
              </Text>
            </View>
          </View>

          {/* Bento stats */}
          <View style={s.bentoGrid}>
            <View style={[s.bentoCard, { flex: 1, marginRight: 8 }]}>
              <View style={s.bentoHeader}>
                <Text style={{ fontSize: 18 }}>💧</Text>
                <Text style={s.bentoLabel}>Umidità</Text>
              </View>
              <Text style={s.bentoValue}>{data.humidity || '--'}</Text>
              <Text style={s.bentoSub}>Punto di rugiada 12°</Text>
            </View>
            <View style={[s.bentoCard, { flex: 1, marginLeft: 8 }]}>
              <View style={s.bentoHeader}>
                <Text style={{ fontSize: 18 }}>💨</Text>
                <Text style={s.bentoLabel}>Vento</Text>
              </View>
              <Text style={s.bentoValue}>{data.wind || '--'}</Text>
              <Text style={s.bentoSub}>Direzione {data.windDir || '--'}</Text>
            </View>
          </View>

          {/* Tramonto */}
          <View style={[s.bentoCard, { marginBottom: 16 }]}>
            <View style={[s.bentoHeader, { marginBottom: 16 }]}>
              <View style={s.row}>
                <Text style={{ fontSize: 18, marginRight: 8 }}>🌅</Text>
                <Text style={s.bentoLabel}>Tramonto</Text>
              </View>
              <Text style={s.bentoValue}>{data.sunset || '--'}</Text>
            </View>
            <Svg width={chartW} height={60} viewBox={`0 0 ${chartW} 60`}>
              <Defs>
                <SvgGrad id="sunsetGrad" x1="0" y1="0" x2="1" y2="0">
                  <Stop offset="0%" stopColor={C.primary} />
                  <Stop offset="50%" stopColor={C.tertiary} />
                  <Stop offset="100%" stopColor="#414755" />
                </SvgGrad>
              </Defs>
              <Path d={`M0,55 Q${chartW / 2},-10 ${chartW},55`} fill="none" stroke="url(#sunsetGrad)" strokeWidth="2.5" />
              <Circle cx={chartW * 0.75} cy={20} r={4} fill={C.tertiary} />
            </Svg>
            <View style={s.sunsetLabels}>
              <Text style={s.sunsetLabel}>ALBA 06:12</Text>
              <Text style={s.sunsetLabel}>RESTANO 4H DI LUCE</Text>
            </View>
          </View>

          {/* Grafico 24h */}
          <View style={s.chartCard}>
            <View style={s.chartHeader}>
              <View>
                <Text style={s.chartTitle}>Tendenza 24 Ore</Text>
                <Text style={s.chartSub}>Temperature in aggiornamento</Text>
              </View>
              <View style={s.row}>
                <View style={s.chipActive}><Text style={s.chipActiveText}>Oggi</Text></View>
                <View style={[s.chip, { marginLeft: 6 }]}><Text style={s.chipText}>Domani</Text></View>
              </View>
            </View>
            <Svg width={chartW} height={CHART_H + 20} viewBox={`0 0 ${chartW} ${CHART_H + 20}`}>
              <Defs>
                <SvgGrad id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0%" stopColor={C.primaryContainer} stopOpacity="0.3" />
                  <Stop offset="100%" stopColor={C.primaryContainer} stopOpacity="0" />
                </SvgGrad>
              </Defs>
              <Path d={areaPath} fill="url(#areaGrad)" />
              <Path d={linePath} fill="none" stroke={C.primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              {pts.filter((_, i) => i % 2 === 0).map((p, i) => (
                <Circle key={i} cx={p.x} cy={p.y} r={4} fill={C.surfaceContainerHigh} stroke={C.primary} strokeWidth="2" />
              ))}
            </Svg>
            <View style={s.timeLabels}>
              {['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'].map(t => (
                <Text key={t} style={s.timeLabel}>{t}</Text>
              ))}
            </View>
          </View>

          {/* Previsioni orarie */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.hourlyScroll} style={{ marginBottom: 20 }}>
            {hourly.map((h, i) => (
              <View key={i} style={[s.hourlyCard, h.active && s.hourlyCardActive]}>
                <Text style={[s.hourlyTime, h.active && { color: C.primary, fontWeight: '700' }]}>{h.time}</Text>
                <Text style={{ fontSize: 22 }}>{h.emoji}</Text>
                <Text style={[s.hourlyTemp, h.hot && { color: C.tertiary }]}>{h.temp}</Text>
              </View>
            ))}
          </ScrollView>

          {/* Previsioni 7 giorni */}
          <Text style={s.forecastTitle}>Previsioni 7 Giorni</Text>
          <View style={s.forecastList}>
            {weekly.map((day, i) => (
              <View key={i} style={s.forecastRow}>
                <View style={[s.row, { width: '28%' }]}>
                  <Text style={s.forecastDay}>{day.day}</Text>
                  <Text style={{ fontSize: 18, marginLeft: 10 }}>{day.emoji}</Text>
                </View>
                <View style={[s.row, { flex: 1, gap: 8 }]}>
                  <Text style={s.forecastMin}>{day.min}</Text>
                  <View style={s.tempBar}>
                    <View style={[s.tempFill, { backgroundColor: day.hot ? C.tertiary : C.primary }]} />
                  </View>
                  <Text style={[s.forecastMax, { color: day.hot ? C.tertiary : C.primary }]}>{day.max}</Text>
                </View>
                <Text style={[s.forecastRain, parseInt(day.rain) > 50 && { color: C.primary, fontWeight: '700' }]}>
                  Pioggia {day.rain}
                </Text>
              </View>
            ))}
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
    paddingHorizontal: 16, paddingTop: 52, paddingBottom: 14,
    backgroundColor: 'rgba(11,19,38,0.6)',
  },
  backBtn: { padding: 8 },
  backIcon: { fontSize: 22, color: C.primary },
  headerIcon: { fontSize: 20 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: C.onSurface, marginLeft: 8 },
  cityTag: { fontSize: 13, fontWeight: '600', color: C.onSurface, marginRight: 8 },
  iconBtn: { padding: 8, borderRadius: 999 },
  iconBtnText: { fontSize: 18, color: C.onSurface },
  row: { flexDirection: 'row', alignItems: 'center' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 0 },
  hero: { height: 340, borderRadius: 24, overflow: 'hidden', marginBottom: 16 },
  heroImage: { position: 'absolute', width: '100%', height: '100%' },
  heroOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, height: '75%', backgroundColor: 'rgba(11,19,38,0.7)' },
  heroContent: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 24 },
  conditionBadge: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(170,199,255,0.2)',
    paddingHorizontal: 12, paddingVertical: 5, borderRadius: 999, alignSelf: 'flex-start', marginBottom: 12,
  },
  conditionText: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, color: C.primary },
  heroTemp: { fontSize: 80, fontWeight: '800', color: C.onSurface, letterSpacing: -4, lineHeight: 90 },
  heroSub: { fontSize: 16, color: C.onSurfaceVariant, marginTop: 4 },
  bentoGrid: { flexDirection: 'row', marginBottom: 16 },
  bentoCard: { backgroundColor: C.surfaceContainerHigh, borderRadius: 20, padding: 18 },
  bentoHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  bentoLabel: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1.5, color: C.onSurfaceVariant },
  bentoValue: { fontSize: 24, fontWeight: '700', color: C.onSurface },
  bentoSub: { fontSize: 11, color: C.onSurfaceVariant, marginTop: 4 },
  sunsetLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4 },
  sunsetLabel: { fontSize: 10, color: C.onSurfaceVariant },
  chartCard: { backgroundColor: C.surfaceContainerLow, borderRadius: 20, padding: 20, marginBottom: 16 },
  chartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 20 },
  chartTitle: { fontSize: 20, fontWeight: '700', color: C.onSurface },
  chartSub: { fontSize: 12, color: C.onSurfaceVariant, marginTop: 2 },
  chipActive: { backgroundColor: C.primaryContainer, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 999 },
  chipActiveText: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, color: '#001b3e' },
  chip: { backgroundColor: C.surfaceContainerHighest, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 999 },
  chipText: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, color: C.onSurfaceVariant },
  timeLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 4, paddingHorizontal: 2 },
  timeLabel: { fontSize: 10, color: C.onSurfaceVariant },
  hourlyScroll: { gap: 10, paddingHorizontal: 2 },
  hourlyCard: { width: 84, backgroundColor: 'rgba(45,52,73,0.4)', borderRadius: 18, padding: 14, alignItems: 'center', gap: 8 },
  hourlyCardActive: { borderWidth: 2, borderColor: 'rgba(170,199,255,0.3)' },
  hourlyTime: { fontSize: 11, color: C.onSurfaceVariant, textTransform: 'uppercase' },
  hourlyTemp: { fontSize: 17, fontWeight: '700', color: C.onSurface },
  forecastTitle: { fontSize: 22, fontWeight: '700', color: C.onSurface, marginBottom: 14, paddingHorizontal: 2 },
  forecastList: { gap: 8 },
  forecastRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: C.surfaceContainerHigh, borderRadius: 16, padding: 14 },
  forecastDay: { fontSize: 16, fontWeight: '600', color: C.onSurface },
  forecastMin: { fontSize: 12, color: C.onSurfaceVariant },
  forecastMax: { fontSize: 12, fontWeight: '700' },
  tempBar: { flex: 1, height: 4, backgroundColor: C.surfaceContainerHighest, borderRadius: 2, overflow: 'hidden' },
  tempFill: { position: 'absolute', left: '20%', right: '15%', top: 0, bottom: 0, borderRadius: 2 },
  forecastRain: { width: '30%', textAlign: 'right', fontSize: 12, color: C.onSurfaceVariant },
});
