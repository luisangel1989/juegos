// SIMULADOR DE PARTIDOS - Versión básica ejecutable
class MatchSimulator {
    constructor() {
        this.teams = {};
    }

    // Calcular fuerza de un equipo
    calculateTeamStrength(teamPlayers) {
        let totalAttack = 0;
        let totalDefense = 0;
        let totalCondition = 0;
        
        teamPlayers.forEach(player => {
            totalAttack += player.attack || 50;
            totalDefense += player.defense || 50;
            totalCondition += player.condition || 100;
        });
        
        const avgCondition = totalCondition / teamPlayers.length;
        const strength = ((totalAttack * 0.6 + totalDefense * 0.4) / teamPlayers.length) * (avgCondition / 100);
        
        return Math.round(strength * 100) / 100;
    }

    // Simular un partido
    simulateMatch(homeTeam, awayTeam) {
        console.log("⚽ Iniciando simulación de partido...");
        
        // 1. Calcular fuerzas
        const homeStrength = this.calculateTeamStrength(homeTeam);
        const awayStrength = this.calculateTeamStrength(awayTeam);
        
        // 2. Factor aleatorio (suerte)
        const luckFactor = 0.8 + Math.random() * 0.4; // Entre 0.8 y 1.2
        
        // 3. Calcular probabilidad de gol
        const homeGoalChance = (homeStrength / (homeStrength + awayStrength)) * luckFactor;
        const awayGoalChance = (awayStrength / (homeStrength + awayStrength)) * (1 / luckFactor);
        
        // 4. Generar goles (máximo 5 por equipo)
        const homeGoals = this.generateGoals(homeGoalChance);
        const awayGoals = this.generateGoals(awayGoalChance);
        
        // 5. Reducir condición de jugadores
        this.reduceCondition(homeTeam, 25);
        this.reduceCondition(awayTeam, 25);
        
        return {
            homeGoals,
            awayGoals,
            homeStrength,
            awayStrength,
            details: `${homeTeam.length} vs ${awayTeam.length} jugadores`
        };
    }
    
    generateGoals(chance) {
        let goals = 0;
        // Simular 10 oportunidades de gol
        for (let i = 0; i < 10; i++) {
            if (Math.random() < chance / 3) {
                goals++;
            }
        }
        return Math.min(goals, 5); // Máximo 5 goles
    }
    
    reduceCondition(team, percentage) {
        team.forEach(player => {
            player.condition = Math.max(player.condition - percentage, 0);
        });
    }
}

module.exports = MatchSimulator;
