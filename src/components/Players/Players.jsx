import React, { use, useState } from 'react';
import AvailablePlayers from './AvailablePlayers/AvailablePlayers';
import SelectedPlayers from './SelectedPlayers/SelectedPlayers';

const Players = ({playersPromise}) => {
    const players = use(playersPromise);
    // console.log(players);
    const [selectedType, setSelectedType]=useState('available');
    console.log(selectedType,'selectedType');
    
    return (
        <div className='container mx-auto my-15'>
            <div className='flex justify-between items-center gap-4 mb-6'>
                {selectedType === 'available'? <h2 className='font-bold text-3xl'>Available Player</h2> : <h2 className='font-bold text-3xl'>Selected Players (2/12)</h2>}
                <div>
                    <button onClick={()=> setSelectedType("available")} className={`btn ${selectedType === 'available'? 'bg-[#E7FE29]' : ''}
                      rounded-r-none rounded-l-xl`}>Available</button>


                    <button onClick={()=> setSelectedType("Selected")}  className={`btn rounded-l-none rounded-r-xl ${selectedType === 'Selected'? 'bg-[#E7FE29]' : ''}`}>Selected(0)</button>
                    {/* ${selectedType === 'available'?} */}
                </div>
            </div>
            {selectedType === 'available'? <AvailablePlayers players={players}/> : <SelectedPlayers></SelectedPlayers>}
        </div>
    );
};

export default Players;