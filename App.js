import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import PlayersDatabase from './src/data/PlayersDatabase';
import MatchSimulator from './src/game_logic/MatchSimulator';

const HomeScreen = ({ db, onNavigate }) => (
  <SafeAreaView style={styles.container}>
    <StatusBar barStyle="light-content" />
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <Text style={styles.title}>⚽ Football Dynasty</Text>
      <Text style={styles.subtitle}>Construye tu imperio futbolístico</Text>
      
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Mi Equipo</Text>
          <Text style={styles.statValue}>{db.getMyTeam().length}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Jugadores Disponibles</Text>
          <Text style={styles.statValue}>{db.getAvailablePlayers().length}</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Total Jugadores</Text>
          <Text style={styles.statValue}>{db.players.length}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => onNavigate('team')}>
        <Text style={styles.buttonText}>👥 Mi Equipo</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => onNavigate('market')}>
        <Text style={styles.buttonText}>💰 Mercado de Pases</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => onNavigate('match')}>
        <Text style={styles.buttonText}>⚽ Jugar Partido</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => onNavigate('clubs')}>
        <Text style={styles.buttonText}>🏆 Clubes</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => onNavigate('league')}>
        <Text style={styles.buttonText}>📊 Ligas</Text>
      </TouchableOpacity>
    </ScrollView>
  </SafeAreaView>
);

const TeamScreen = ({ db, onBack }) => (
  <SafeAreaView style={styles.container}>
    <TouchableOpacity style={styles.backButton} onPress={onBack}>
      <Text style={styles.backButtonText}>← Volver</Text>
    </TouchableOpacity>
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <Text style={styles.title}>👥 Mi Equipo</Text>
      {db.getMyTeam().length === 0 ? (
        <Text style={styles.emptyText}>No tienes jugadores aún</Text>
      ) : (
        db.getMyTeam().map(player => (
          <View key={player.id} style={styles.playerCard}>
            <Text style={styles.playerName}>{player.name}</Text>
            <Text style={styles.playerInfo}>{player.position} • {player.age} años</Text>
            <View style={styles.playerStats}>
              <Text style={styles.stat}>ATQ: {player.attack}</Text>
              <Text style={styles.stat}>DEF: {player.defense}</Text>
              <Text style={styles.stat}>CON: {player.condition}%</Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  </SafeAreaView>
);

const MarketScreen = ({ db, onBack }) => {
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const handleBuy = (playerId) => {
    const result = db.buyPlayer(playerId);
    if (result.success) {
      alert(`¡${result.player.name} fichado correctamente!`);
      setSelectedPlayer(null);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Volver</Text>
      </TouchableOpacity>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>💰 Mercado de Pases</Text>
        {db.getAvailablePlayers().length === 0 ? (
          <Text style={styles.emptyText}>No hay jugadores disponibles</Text>
        ) : (
          db.getAvailablePlayers().slice(0, 10).map(player => (
            <View key={player.id} style={styles.playerCard}>
              <Text style={styles.playerName}>{player.name}</Text>
              <Text style={styles.playerInfo}>{player.position} • {player.age} años</Text>
              <View style={styles.playerStats}>
                <Text style={styles.stat}>ATQ: {player.attack}</Text>
                <Text style={styles.stat}>DEF: {player.defense}</Text>
                <Text style={styles.stat}>Valor: ${(player.value / 1000000).toFixed(1)}M</Text>
              </View>
              <TouchableOpacity 
                style={styles.buyButton}
                onPress={() => handleBuy(player.id)}
              >
                <Text style={styles.buyButtonText}>Fichar</Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const MatchScreen = ({ db, onBack }) => {
  const [result, setResult] = useState(null);

  const handlePlayMatch = () => {
    const myTeam = db.getMyTeam();
    if (myTeam.length === 0) {
      alert('Necesitas al menos un jugador en tu equipo');
      return;
    }

    const simulator = new MatchSimulator();
    const opponents = db.getAvailablePlayers().slice(0, myTeam.length);
    
    const matchResult = simulator.simulateMatch(myTeam, opponents);
    setResult(matchResult);
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Volver</Text>
      </TouchableOpacity>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>⚽ Jugar Partido</Text>
        
        <TouchableOpacity style={styles.button} onPress={handlePlayMatch}>
          <Text style={styles.buttonText}>Jugar Partido Amistoso</Text>
        </TouchableOpacity>

        {result && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>🏆 Resultado del Partido</Text>
            <View style={styles.scoreBoard}>
              <View style={styles.scoreColumn}>
                <Text style={styles.scoreTeam}>Tu Equipo</Text>
                <Text style={styles.scoreNumber}>{result.homeGoals}</Text>
              </View>
              <Text style={styles.scoreSeparator}>-</Text>
              <View style={styles.scoreColumn}>
                <Text style={styles.scoreTeam}>Rival</Text>
                <Text style={styles.scoreNumber}>{result.awayGoals}</Text>
              </View>
            </View>
            <Text style={styles.resultInfo}>
              Fuerza Tu Equipo: {result.homeStrength}
            </Text>
            <Text style={styles.resultInfo}>
              Fuerza Rival: {result.awayStrength}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const ClubsScreen = ({ db, onBack }) => {
  const clubSystem = db.getClubSystem();
  const divisions = ['Super', 'Premier', 'Master', 'Pro'];

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Volver</Text>
      </TouchableOpacity>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>🏆 Clubes</Text>
        
        {divisions.map(division => (
          <View key={division}>
            <Text style={styles.sectionTitle}>{division}</Text>
            {clubSystem.getClubsByDivision(division).map(club => (
              <View key={club.id} style={styles.clubCard}>
                <Text style={styles.clubName}>{club.name}</Text>
                <View style={styles.clubStats}>
                  <Text style={styles.clubStat}>Jugadores: {club.players.length}</Text>
                  <Text style={styles.clubStat}>Fuerza: {club.getOverallStrength()}</Text>
                  <Text style={styles.clubStat}>Puntos: {club.points}</Text>
                </View>
              </View>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const LeagueScreen = ({ db, onBack }) => {
  const clubSystem = db.getClubSystem();
  const standings = clubSystem.getStandings('Super');

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>← Volver</Text>
      </TouchableOpacity>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>📊 Tabla de Posiciones</Text>
        
        {standings.map((standing, idx) => (
          <View key={idx} style={styles.standingRow}>
            <Text style={styles.standingPos}>{idx + 1}</Text>
            <View style={styles.standingInfo}>
              <Text style={styles.standingClub}>{standing.club}</Text>
              <Text style={styles.standingDetail}>
                {standing.won}G {standing.drawn}E {standing.lost}P
              </Text>
            </View>
            <Text style={styles.standingPoints}>{standing.points}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default function App() {
  const [db, setDb] = useState(null);
  const [currentScreen, setCurrentScreen] = useState('home');

  useEffect(() => {
    // Inicializar la base de datos
    setDb(new PlayersDatabase());
  }, []);

  if (!db) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Cargando Football Dynasty...</Text>
      </View>
    );
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'team':
        return <TeamScreen db={db} onBack={() => setCurrentScreen('home')} />;
      case 'market':
        return <MarketScreen db={db} onBack={() => setCurrentScreen('home')} />;
      case 'match':
        return <MatchScreen db={db} onBack={() => setCurrentScreen('home')} />;
      case 'clubs':
        return <ClubsScreen db={db} onBack={() => setCurrentScreen('home')} />;
      case 'league':
        return <LeagueScreen db={db} onBack={() => setCurrentScreen('home')} />;
      default:
        return <HomeScreen db={db} onNavigate={setCurrentScreen} />;
    }
  };

  return renderScreen();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
  loadingText: {
    fontSize: 18,
    color: '#00d4ff',
    fontWeight: 'bold',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#00d4ff',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00d4ff',
    marginTop: 20,
    marginBottom: 10,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
    gap: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#16213e',
    borderRadius: 10,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#00d4ff',
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00d4ff',
  },
  button: {
    backgroundColor: '#0f3460',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#00d4ff',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#00d4ff',
    textAlign: 'center',
  },
  backButton: {
    padding: 15,
    backgroundColor: '#0f3460',
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#00d4ff',
    fontWeight: '600',
  },
  playerCard: {
    backgroundColor: '#16213e',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#e94560',
  },
  playerName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  playerInfo: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  playerStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  stat: {
    fontSize: 12,
    color: '#00d4ff',
    fontWeight: '600',
  },
  buyButton: {
    backgroundColor: '#00d4ff',
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
  },
  buyButtonText: {
    color: '#1a1a2e',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginTop: 20,
  },
  resultContainer: {
    backgroundColor: '#16213e',
    borderRadius: 10,
    padding: 20,
    marginTop: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#ffd700',
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 15,
  },
  scoreBoard: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 15,
    backgroundColor: '#0f3460',
    borderRadius: 10,
  },
  scoreColumn: {
    alignItems: 'center',
  },
  scoreTeam: {
    fontSize: 12,
    color: '#999',
    marginBottom: 5,
  },
  scoreNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#00d4ff',
  },
  scoreSeparator: {
    fontSize: 24,
    color: '#999',
  },
  resultInfo: {
    fontSize: 13,
    color: '#00d4ff',
    marginBottom: 5,
  },
  clubCard: {
    backgroundColor: '#16213e',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#ffd700',
  },
  clubName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  clubStats: {
    gap: 5,
  },
  clubStat: {
    fontSize: 12,
    color: '#00d4ff',
  },
  standingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#16213e',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#00d4ff',
  },
  standingPos: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffd700',
    width: 30,
  },
  standingInfo: {
    flex: 1,
    marginLeft: 10,
  },
  standingClub: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
  },
  standingDetail: {
    fontSize: 12,
    color: '#999',
    marginTop: 3,
  },
  standingPoints: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00d4ff',
    marginLeft: 10,
  },
});
