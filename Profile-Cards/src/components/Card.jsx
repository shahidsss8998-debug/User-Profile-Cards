import React from 'react'

const Card = (props) => {
    return (
        <div className='w-full max-w-[350px] bg-slate-800 rounded-2xl flex flex-col shadow-2xl overflow-hidden border border-slate-700'>
            <div className='w-full p-6 bg-linear-to-r from-blue-600 to-indigo-600'>
                <h1 className='text-center text-white font-bold text-2xl tracking-wide'>{props.name}</h1>
            </div>
            <div className='w-full px-6 py-8'>
                <div className='flex justify-center items-center flex-col gap-4'>
                    <div className="p-1 rounded-full bg-linear-to-tr from-blue-500 to-purple-500">
                        <img className='h-28 w-28 object-cover border-4 border-slate-800' src={props.image} alt="Profile" />
                    </div>
                    <p className='text-sm font-light text-center text-slate-300 leading-relaxed px-2'>
                        {props.about}
                    </p>
                </div>
                
                <div className='flex justify-between items-center mt-8 px-4'>
                    <div className="flex flex-col items-center">
                        <h4 className="text-lg font-bold">{props.post}</h4>
                        <p className="text-[10px] uppercase tracking-wider text-slate-400">Post</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <h4 className="text-lg font-bold">{props.followers}</h4>
                        <p className="text-[10px] uppercase tracking-wider text-slate-400">Followers</p>
                    </div>
                    <div className="flex flex-col items-center">
                        <h4 className="text-lg font-bold">{props.following}</h4>
                        <p className="text-[10px] uppercase tracking-wider text-slate-400">Following</p>
                    </div>
                </div>

                <div className='flex justify-center gap-3 mt-8'>
                    <button className='text-xs sm:text-sm px-6 py-2.5 w-full font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all active:scale-95 shadow-lg shadow-blue-900/20'>
                        Follow
                    </button>
                    <button className='text-xs sm:text-sm px-6 py-2.5 w-full font-bold bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all active:scale-95 border border-slate-600'>
                        Message
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Card