import React from 'react';

const PlayerTable: React.FC = () => {
    return (
        <div>
            <div>
                <h3>Ranking graczy</h3>
            </div>

            <div>
                <table>
                    <thead>
                        <tr>
                            <th>Postęp</th>
                            <th>Nazwa gracza</th>
                            <th>WPM</th>
                            <th>Dokładność</th>
                        </tr>
                    </thead>
                    <tbody></tbody>
                </table>
            </div>
        </div>
    );
};

export default PlayerTable;
