import React, { Component } from 'react';
// import { ScrollView, StyleSheet, Text } from 'react-native';
// import { PieChart } from 'libreriagrafico';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DashboardPrincipale from './screens/DashboardPrincipale';
import Ricerca from './screens/Ricerca.js';
import Impostazioni from './screens/Impostazioni.js';
import DettaglioCitta from './screens/DettaglioCitta';
import MappaTermica from './screens/MappaTermica';
import {
  fetchCurrentWeatherForAll,
  fetchFullDataForCities,
  fetchCityFullData,
} from './services/weatherApi';

// const spese = [
//   { label: 'Spese Mediche', value: 500, color: '#6C63FF' },
//   { label: 'Utenze domestiche', value: 180, color: '#2DD4BF' },
//   { label: 'Abbonamenti', value: 100, color: '#F97316' },
//   { label: 'Altro',      value:  900, color: '#94A3B8' },
// ];

const DEFAULT_FAVORITES = ['Roma', 'Milano', 'Parigi', 'Berlino', 'Londra', 'Madrid'];
const STORAGE_KEY = '@observatory_favorites';

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTab:      'dashboard',
      detailCity:     null,
      weatherData:    {},       // dati completi solo per le città preferite
      allCitiesTemps: {},       // solo temp corrente per tutte le 52 città
      favoriteCities: DEFAULT_FAVORITES,
      loading:        true,
    };
    this.navigate       = this.navigate.bind(this);
    this.goBack         = this.goBack.bind(this);
    this.onTabPress     = this.onTabPress.bind(this);
    this.toggleFavorite = this.toggleFavorite.bind(this);
  }

  async componentDidMount() {
    // Carica i preferiti salvati, o usa il default se è la prima apertura
    let favoriteCities = DEFAULT_FAVORITES;
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        favoriteCities = JSON.parse(saved);
      }
    } catch (_) {}

    this.setState({ favoriteCities });

    Promise.all([
      fetchCurrentWeatherForAll(),
      fetchFullDataForCities(favoriteCities),
    ])
      .then(([allCitiesTemps, weatherData]) => {
        this.setState({ allCitiesTemps, weatherData, loading: false });
      })
      .catch(() => this.setState({ loading: false }));
  }

  navigate(screen, params) {
    if (screen === 'dettaglio') {
      this.setState({ detailCity: (params && params.city) || 'Roma' });
    } else {
      this.setState({ detailCity: null, activeTab: screen });
    }
  }

  goBack() {
    this.setState({ detailCity: null });
  }

  onTabPress(tab) {
    this.navigate(tab);
  }

  toggleFavorite(city) {
    this.setState(prev => {
      const isFav = prev.favoriteCities.includes(city);
      let newFavs;

      if (isFav) {
        newFavs = prev.favoriteCities.filter(c => c !== city);
        const newWeatherData = Object.keys(prev.weatherData)
          .filter(k => k !== city)
          .reduce((acc, k) => { acc[k] = prev.weatherData[k]; return acc; }, {});
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newFavs)).catch(() => {});
        return { favoriteCities: newFavs, weatherData: newWeatherData };
      } else {
        newFavs = [...prev.favoriteCities, city];
        // Scarica dati completi in background
        fetchCityFullData(city)
          .then(data => {
            this.setState(prev2 => ({
              weatherData: { ...prev2.weatherData, [city]: data },
            }));
          })
          .catch(() => {});
        AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newFavs)).catch(() => {});
        return { favoriteCities: newFavs };
      }
    });
  }

  render() {
    const { activeTab, detailCity, weatherData, allCitiesTemps, favoriteCities, loading } = this.state;

    if (loading) {
      return (
        <View style={s.loading}>
          <ActivityIndicator size="large" color="#aac7ff" />
        </View>
      );
    }

    const navProps = {
      navigate:       this.navigate,
      goBack:         this.goBack,
      activeTab,
      onTabPress:     this.onTabPress,
      weatherData,
      allCitiesTemps,
      favoriteCities,
      toggleFavorite: this.toggleFavorite,
    };

    if (detailCity) {
      return <DettaglioCitta {...navProps} city={detailCity} />;
    }

    switch (activeTab) {
      case 'ricerca':  return <Ricerca {...navProps} />;
      case 'imposta':  return <Impostazioni {...navProps} />;
      case 'mappa':    return <MappaTermica {...navProps} />;
      default:         return <DashboardPrincipale {...navProps} />;
    }
  }
}

const s = StyleSheet.create({
  loading: { flex: 1, backgroundColor: '#0b1326', alignItems: 'center', justifyContent: 'center' },
});
