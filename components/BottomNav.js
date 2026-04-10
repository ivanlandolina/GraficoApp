import React, { Component } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ALL_ITEMS = [
  { tab: 'dashboard', label: 'Dashboard', emoji: '📊' },
  { tab: 'ricerca',   label: 'Esplora',   emoji: '🔍' },
  { tab: 'mappa',     label: 'Mappa',     emoji: '🗺'  },
  { tab: 'imposta', label: 'Impostazioni', emoji: '⚙️' },
];

export default class BottomNav extends Component {
  render() {
    const { activeTab, onTabPress } = this.props;
    return (
      <View style={s.nav}>
        {ALL_ITEMS.map((item, i) => {
          const isActive = item.tab === activeTab;
          return (
            <TouchableOpacity
              key={i}
              style={[s.item, isActive && s.itemActive]}
              onPress={() => onTabPress(item.tab)}
            >
              <Text style={{ fontSize: 20 }}>{item.emoji}</Text>
              <Text style={[s.label, isActive && s.labelActive]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    );
  }
}

const s = StyleSheet.create({
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingBottom: 28,
    paddingTop: 12,
    backgroundColor: 'rgba(11,19,38,0.85)',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  item: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  itemActive: { backgroundColor: 'rgba(0,122,255,0.2)' },
  label: {
    fontSize: 8,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginTop: 4,
    color: 'rgba(218,226,253,0.4)',
  },
  labelActive: { color: '#007AFF' },
});
