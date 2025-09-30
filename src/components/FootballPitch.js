import React from 'react';

// Movimos `formation` aquí ya que solo es usado por este componente
const formation = {
    'POR': 'Portero', 'LTD': 'Lateral Der.', 'DFC1': 'Central', 'DFC2': 'Central',
    'LTI': 'Lateral Izq.', 'MC1': 'Medio', 'MC2': 'Pivote', 'MC3': 'Medio',
    'ED': 'Extremo Der.', 'DC': 'Delantero', 'EI': 'Extremo Izq.'
};

function FootballPitch({ lineup, onPositionSelect }) {
    return (
        <div className="football-pitch">
            {Object.keys(formation).map(posId => (
                <div
                    key={posId}
                    className={`player-position pos-${posId}`}
                    onClick={() => onPositionSelect(posId)}
                >
                    {lineup[posId] ? lineup[posId].name : '?'}
                    <span className="position-name">{formation[posId]}</span>
                </div>
            ))}
        </div>
    );
}

export default FootballPitch;