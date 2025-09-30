import React, { useState } from 'react'; // Técnica: Importar React y hooks
import './App.css'; // Técnica: Importar los estilos del componente
import PlayerPool from './components/PlayerPool'; // Técnica: Importar componente hijo
import FootballPitch from './components/FootballPitch'; // Técnica: Importar componente hijo

const initialPlayers = [
    { id: 1, name: 'G. Ochoa', pos: 'POR' }, { id: 2, name: 'A. Talavera', pos: 'POR' },
    { id: 3, name: 'K. Álvarez', pos: 'DEF' }, { id: 4, name: 'J. Sánchez', pos: 'DEF' },
    { id: 5, name: 'C. Montes', pos: 'DEF' }, { id: 6, name: 'H. Moreno', pos: 'DEF' },
    { id: 7, name: 'J. Vásquez', pos: 'DEF' }, { id: 8, name: 'G. Arteaga', pos: 'DEF' },
    { id: 9, name: 'E. Álvarez', pos: 'MED' }, { id: 10, name: 'L. Chávez', pos: 'MED' },
    { id: 11, name: 'H. Herrera', pos: 'MED' }, { id: 12, name: 'A. Guardado', pos: 'MED' },
    { id: 13, name: 'C. Rodríguez', pos: 'MED' }, { id: 14, name: 'E. Gutiérrez', pos: 'MED' },
    { id: 15, name: 'H. Lozano', pos: 'DEL' }, { id: 16, name: 'A. Vega', pos: 'DEL' },
    { id: 17, name: 'R. Jiménez', pos: 'DEL' }, { id: 18, name: 'S. Giménez', pos: 'DEL' },
];

function App() {
    const [players, setPlayers] = useState(initialPlayers);
    const [selectedPlayerId, setSelectedPlayerId] = useState(null);
    const [lineup, setLineup] = useState({});
    
    // El resto de la lógica se mantiene igual
    const assignedPlayerIds = Object.values(lineup).filter(Boolean).map(p => p.id);

    const handlePlayerSelect = (playerId) => {
        setSelectedPlayerId(prevId => prevId === playerId ? null : playerId);
    };
    
    const handlePositionSelect = (positionKey) => {
        if (!selectedPlayerId) {
            if(lineup[positionKey]) {
                setLineup(prev => ({...prev, [positionKey]: null}));
            }
            return;
        }
        
        const playerToAssign = players.find(p => p.id === selectedPlayerId);
        if (assignedPlayerIds.includes(playerToAssign.id) && !lineup[positionKey]) return;

        setLineup(prevLineup => ({
            ...prevLineup,
            [positionKey]: playerToAssign
        }));
        setSelectedPlayerId(null);
    };

    const resetLineup = () => {
        setLineup({});
        setSelectedPlayerId(null);
    };

    return (
        <div>
            <header className="header mb-4">
                <h1><i className="fa-solid fa-futbol me-2"></i> Mi Once Ideal</h1>
                <p className="lead">Arma tu alineación titular 4-3-3</p>
            </header>
            
            <div className="container-fluid">
                <div className="row">
                    <div className="col-lg-3 col-md-4">
                        <PlayerPool 
                            players={players}
                            onPlayerSelect={handlePlayerSelect}
                            selectedPlayerId={selectedPlayerId}
                            assignedPlayerIds={assignedPlayerIds}
                        />
                        <div className="d-grid gap-2 mt-3">
                            <button className="btn btn-danger" onClick={resetLineup}>
                                <i className="fa-solid fa-trash me-2"></i> Limpiar Alineación
                            </button>
                        </div>
                    </div>
                    <div className="col-lg-9 col-md-8">
                        <FootballPitch 
                            lineup={lineup}
                            onPositionSelect={handlePositionSelect}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;