import React from 'react';
import Card from '../../UI/playerCard';
// const AvailablePlayers = ({players}) => {
//     // console.log(players, 'players');
//     // console.log({players});
    
//     return (
//         <div className='container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
//             {
//             players.map(player => {
//                 // console.log(player, 'hi');     
//                 return(
//                     <>
//                     <div className="card bg-base-100  shadow-sm mt-6">
//                         <figure>
//                             <img
//                             src={player.playerImg} 
//                             alt="Shoes" />
//                         </figure>

//                         <div className="card-body">
//                             <h2 className="card-title"><FaUser />{player.playerName}</h2>
//                             <div className='flex justify-between'>
//                                 <div className='flex gap-2 items-center'>
//                                     <FaFlag />
//                                     <p>{player.playerCountry}</p>
//                                 </div>
//                                 <button className='btn'>{player.playerType}</button>
//                             </div>

//                             <div className="divider"></div>

//                             <h2 className='font-bold'>({player.rating})</h2>
//                             <div className='flex justify-between font-bold'>
//                                 <p>{player.batStyle}</p>
//                                 <p className='text-right'>{player.bowlingStyle}</p>
//                             </div>

//                             <div className="card-actions justify-between items-center">
//                                 <p className='font-semibold'>Price: ${player.price}</p>
//                             <button className="btn">Choose Player</button>
//                             </div>
//                         </div>
//                     </div>
                    
//                     </>
//                     ) 
//                 })
//             }
//         </div>
//     );
// };
// export default AvailablePlayers;

const AvailablePlayers = ({ players }) => {
    return (
        <div className='container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10'>
            {
                players.map(player => (
                    <Card 
                        key={player.id} 
                        player={player} 
                    />
                ))
            }
        </div>
    );
};

export default AvailablePlayers;