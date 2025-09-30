import React from 'react'; // Técnica: Importar React

function PlayerPool({ players, onPlayerSelect, selectedPlayerId, assignedPlayerIds }) {
    const positions = {
        'POR': 'Porteros',
        'DEF': 'Defensas',
        'MED': 'Mediocampistas',
        'DEL': 'Delanteros'
    };

    return (
        <div className="card shadow-sm player-pool">
            <div className="card-header">
                <h5><i className="fa-solid fa-users me-2"></i>Jugadores Disponibles</h5>
            </div>
            <div className="card-body">
                {Object.keys(positions).map(posKey => (
                    <div key={posKey}>
                        <h6>{positions[posKey]}</h6>
                        <ul className="list-group mb-3">
                            {players.filter(p => p.pos === posKey).map(player => {
                                const isSelected = player.id === selectedPlayerId;
                                const isAssigned = assignedPlayerIds.includes(player.id);
                                let classes = 'list-group-item list-group-item-action';
                                if (isSelected) classes += ' selected';
                                if (isAssigned) classes += ' assigned';

                                return (
                                    <li
                                        key={player.id}
                                        className={classes}
                                        onClick={() => !isAssigned && onPlayerSelect(player.id)}
                                    >
                                        {player.name}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default PlayerPool; // Técnica: Exportar el componente para poder usarlo en otro lado