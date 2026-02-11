// SISTEMA DE CLUBES - Gestión de múltiples clubes y sus plantillas

class Club {
    constructor(id, name, division) {
        this.id = id;
        this.name = name;
        this.division = division;
        this.players = [];
        this.budget = 5000000;
        this.wins = 0;
        this.draws = 0;
        this.losses = 0;
        this.points = 0;
    }

    addPlayer(player) {
        this.players.push(player);
    }

    removePlayer(playerId) {
        this.players = this.players.filter(p => p.id !== playerId);
    }

    getOverallStrength() {
        if (this.players.length === 0) return 0;
        const totalStats = this.players.reduce((sum, p) => sum + (p.attack + p.defense) / 2, 0);
        return Math.round(totalStats / this.players.length);
    }

    recordMatch(goals, conceded, result) {
        if (result === 'win') this.wins++;
        else if (result === 'draw') this.draws++;
        else if (result === 'loss') this.losses++;
        
        this.points = this.wins * 3 + this.draws;
    }

    getStandings() {
        return {
            club: this.name,
            division: this.division,
            played: this.wins + this.draws + this.losses,
            won: this.wins,
            drawn: this.draws,
            lost: this.losses,
            points: this.points,
            players: this.players.length,
            strength: this.getOverallStrength()
        };
    }
}

class ClubSystem {
    constructor() {
        this.clubs = [];
        this.generateClubs();
    }

    generateClubs() {
        const clubNames = [
            'Dragones Azules', 'Titanes Dorados', 'Águilas Negras', 'Vencer FC', 
            'Estrellas Plateadas', 'Leones Verdes', 'Fénix Rojo', 'Cuervos Plateados',
            'Centauros Unidos', 'Velocistas Elite', 'Campeones del Valle', 'Guerreros de Fuego',
            'Tortugas Marinas', 'Gigantes de Piedra', 'Ángeles Negros'
        ];
        
        const divisions = ['Super', 'Premier', 'Master', 'Pro'];
        
        clubNames.forEach((name, index) => {
            const club = new Club(index + 1, name, divisions[index % divisions.length]);
            this.clubs.push(club);
        });
    }

    assignPlayersToClubs(players) {
        // Distribuir jugadores entre clubes (aproximadamente 4-5 por club)
        let playerIndex = 0;
        this.clubs.forEach(club => {
            const playersPerClub = Math.floor(players.length / this.clubs.length);
            for (let i = 0; i < playersPerClub && playerIndex < players.length; i++) {
                const player = JSON.parse(JSON.stringify(players[playerIndex])); // Deep copy
                player.clubId = club.id;
                club.addPlayer(player);
                playerIndex++;
            }
        });
    }

    getClubById(clubId) {
        return this.clubs.find(c => c.id === clubId);
    }

    getClubByName(name) {
        return this.clubs.find(c => c.name === name);
    }

    getAllClubs() {
        return this.clubs;
    }

    getClubsByDivision(division) {
        return this.clubs.filter(c => c.division === division);
    }

    getStandings(division = null) {
        let clubs = division ? this.getClubsByDivision(division) : this.clubs;
        return clubs
            .map(c => c.getStandings())
            .sort((a, b) => {
                if (b.points !== a.points) return b.points - a.points;
                if ((b.won * 3 + b.gf) !== (a.won * 3 + a.gf)) 
                    return (b.won * 3 + b.gf) - (a.won * 3 + a.gf);
                return b.strength - a.strength;
            });
    }

    displayDivisionTable(division) {
        const standings = this.getStandings(division);
        
        console.log(`\n╔════════════════════════════════════════════════════════════════╗`);
        console.log(`║          TABLA DE POSICIONES - División ${division.padEnd(43)} ║`);
        console.log(`╚════════════════════════════════════════════════════════════════╝\n`);
        
        console.log('╔═════╦═════════════════════════╦═══╦═══╦═══╦═════╦════════╗');
        console.log('║  # ║ CLUB                    ║ PJ║ G ║ E ║ Pts ║ Fuerza ║');
        console.log('╠═════╬═════════════════════════╬═══╬═══╬═══╬═════╬════════╣');
        
        standings.forEach((standing, idx) => {
            const pos = String(idx + 1).padStart(2, '0');
            const club = standing.club.padEnd(23, ' ');
            const played = String(standing.played).padStart(1, ' ');
            const won = String(standing.won).padStart(1, ' ');
            const drawn = String(standing.drawn).padStart(1, ' ');
            const points = String(standing.points).padStart(3, ' ');
            const strength = String(standing.strength).padStart(3, ' ');
            
            console.log(`║ ${pos} ║ ${club} ║ ${played}  ║ ${won} ║ ${drawn} ║ ${points} ║  ${strength}   ║`);
        });
        
        console.log('╚═════╩═════════════════════════╩═══╩═══╩═══╩═════╩════════╝\n');
    }

    transferPlayer(playerId, fromClubId, toClubId) {
        const fromClub = this.getClubById(fromClubId);
        const toClub = this.getClubById(toClubId);
        
        if (!fromClub || !toClub) {
            return { success: false, message: 'Club no encontrado' };
        }
        
        const player = fromClub.players.find(p => p.id === playerId);
        if (!player) {
            return { success: false, message: 'Jugador no encontrado en el club' };
        }
        
        fromClub.removePlayer(playerId);
        player.clubId = toClubId;
        toClub.addPlayer(player);
        
        return { success: true, message: `${player.name} transferido exitosamente` };
    }
}

module.exports = { Club, ClubSystem };
