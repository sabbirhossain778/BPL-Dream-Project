import React, { useState } from 'react';
import { FaUser } from "react-icons/fa";
import { FaFlag } from "react-icons/fa6";

const Card = ({ player }) => {
    const [isSelected, setIsSelected] = useState(false);
    return (
        <div className="card bg-base-100 shadow-sm mt-6 border">
            <figure className="px-4 pt-4">
                <img
                    src={player.playerImg}
                    alt={player.playerName}
                    className="rounded-xl h-48 w-full object-cover"
                />
            </figure>

            <div className="card-body">
                <h2 className="card-title gap-3">
                    <FaUser className="text-gray-500" />
                    {player.playerName}
                </h2>

                <div className='flex justify-between items-center'>
                    <div className='flex gap-2 items-center text-gray-600'>
                        <FaFlag />
                        <p>{player.playerCountry}</p>
                    </div>
                    <button className='btn btn-xs bg-gray-100'>{player.playerType}</button>
                </div>

                <div className="divider my-1"></div>

                <h2 className='font-bold text-sm'>Rating: ({player.rating})</h2>

                <div className='flex justify-between font-bold text-sm my-2'>
                    <p>{player.batStyle}</p>
                    <p className='text-right text-gray-500'>{player.bowlingStyle}</p>
                </div>

                <div className="card-actions justify-between items-center">
                    <p className='font-semibold'>Price: ${player.price}</p>

                    <button className="btn" onClick={() => setIsSelected(true)} disabled={isSelected}>
                    {isSelected ? "Selected" : "Choose Player"}</button>
                </div>
            </div>
        </div>
    );
};

export default Card;

