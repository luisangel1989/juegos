// BASE DE DATOS DE JUGADORES
const { ClubSystem } = require('../game_logic/ClubSystem');

class PlayersDatabase {
    constructor() {
        this.players = this.generateInitialPlayers();
        this.clubSystem = new ClubSystem();
        this.clubSystem.assignPlayersToClubs(this.players);
        this.generation = 1;
    }
    
    generateInitialPlayers() {
        const positions = ["GK", "DEF", "MID", "ATT"];
        const names = [
            "Carlos", "Miguel", "Ana", "Luis", "Pedro", "Sofía", "Diego", "Valeria",
            "Javier", "María", "Ricardo", "Fernanda", "Andrés", "Gabriela", "Roberto"
        ];
        const lastNames = [
            "García", "Rodríguez", "Martínez", "López", "González", "Pérez", "Sánchez",
            "Romero", "Torres", "Flores", "Díaz", "Castro", "Vargas", "Reyes", "Morales"
        ];
        
        const players = [];
        
        // Generar 50 jugadores aleatorios
        for (let i = 1; i <= 50; i++) {
            const position = positions[Math.floor(Math.random() * positions.length)];
            const { minAttack, maxAttack, minDefense, maxDefense } = this.getStatsByPosition(position);
            
            players.push({
                id: i,
                name: `${names[Math.floor(Math.random() * names.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
                position: position,
                attack: Math.floor(Math.random() * (maxAttack - minAttack)) + minAttack,
                defense: Math.floor(Math.random() * (maxDefense - minDefense)) + minDefense,
                condition: 100,
                age: Math.floor(Math.random() * 10) + 18, // 18-28 años
                value: Math.floor(Math.random() * 1000000) + 50000,
                team: i <= 15 ? "Tu Equipo" : "Libre" // Los primeros 15 son tuyos
            });
        }
        
        return players;
    }
    
    getStatsByPosition(position) {
        switch(position) {
            case "GK": return { minAttack: 10, maxAttack: 30, minDefense: 70, maxDefense: 95 };
            case "DEF": return { minAttack: 30, maxAttack: 50, minDefense: 60, maxDefense: 85 };
            case "MID": return { minAttack: 50, maxAttack: 75, minDefense: 50, maxDefense: 75 };
            case "ATT": return { minAttack: 70, maxAttack: 90, minDefense: 20, maxDefense: 50 };
            default: return { minAttack: 40, maxAttack: 60, minDefense: 40, maxDefense: 60 };
        }
    }
    
    generateNewPlayers(count = 20) {
        // Generar nuevos jugadores (nuevas generaciones)
        const positions = ["GK", "DEF", "MID", "ATT"];
        const names = [
            "Carlos", "Miguel", "Ana", "Luis", "Pedro", "Sofía", "Diego", "Valeria",
            "Javier", "María", "Ricardo", "Fernanda", "Andrés", "Gabriela", "Roberto"
        ];
        const lastNames = [
            "García", "Rodríguez", "Martínez", "López", "González", "Pérez", "Sánchez",
            "Romero", "Torres", "Flores", "Díaz", "Castro", "Vargas", "Reyes", "Morales"
        ];
        
        const newPlayers = [];
        const startId = Math.max(...this.players.map(p => p.id)) + 1;
        
        for (let i = 0; i < count; i++) {
            const position = positions[Math.floor(Math.random() * positions.length)];
            const { minAttack, maxAttack, minDefense, maxDefense } = this.getStatsByPosition(position);
            
            newPlayers.push({
                id: startId + i,
                name: `${names[Math.floor(Math.random() * names.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
                position: position,
                attack: Math.floor(Math.random() * (maxAttack - minAttack)) + minAttack,
                defense: Math.floor(Math.random() * (maxDefense - minDefense)) + minDefense,
                condition: 100,
                age: Math.floor(Math.random() * 8) + 18,
                value: Math.floor(Math.random() * 1000000) + 50000,
                team: 'Libre',
                generation: this.generation + 1
            });
        }
        
        this.players = [...this.players, ...newPlayers];
        this.generation++;
        
        return newPlayers;
    }
    
    getClubSystem() {
        return this.clubSystem;
    }

    getMyTeam() {
        return this.players.filter(player => player.team === "Tu Equipo");
    }

    getAvailablePlayers() {
        return this.players.filter(player => player.team === "Libre");
    }

    buyPlayer(playerId) {
        const player = this.players.find(p => p.id === playerId);
        if (player && player.team === "Libre") {
            player.team = "Tu Equipo";
            return { success: true, player };
        }
        return { success: false, message: "Jugador no disponible" };
    }
}

module.exports = PlayersDatabase;
