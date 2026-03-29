import React from 'react';
import dollarImg from '../../assets/dollar 1.png'

const navbar = () => {
    return (
        <>
        <div className="navbar bg-base-100 shadow-sm container mx-auto">
            <div className="flex-1">
                <a className="btn btn-ghost text-xl">daisyUI</a>
            </div>
            <div className="flex-none">
                <button className="btn flex justify-between items-center gap-2">
                        0 Coins
                <img src={dollarImg} />
                </button>
            </div>
        </div>
        </>
    );
};

export default navbar;