import React from "react";

function MovieCard({movie}) {
const posterUrl = movie.poster_path
? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
: "https://via.placeholder.com/500x750?text=No+Image";

console.log(movie);
    return (
        <div className="rounded-2xl w-[300px] group cursor-pointer relative ">
         <img className="w-[300px] rounded-2xl h-96 object-cover"
          src={posterUrl} 
          alt={movie.title} />
         <div className="absolute rounded-2xl inset-0 bg-black/70 opacity-0 group-hover:opacity-100 duration-300 flex flex-col justify-center items-center text-center p-4">
         <h2 className="text-xl font-bold text-white mb-2">{movie.title}</h2>
         <p className="text-gray-300 mb-5" >{movie.release_date}</p>
         <div className="flex gap-2">
            <button className="bg-[#605DFF] text-white border-none px-3 py-2 rounded-md cursor-pointer font-semibold hover:bg-[#4a47e0] outline-none">Details</button>
            <button className="bg-[#E0566E] text-[#4D0218] border-none px-3 py-2 rounded-md cursor-pointer font-semibold hover:bg-[#c6445a] outline-none">Favorite</button>
         </div>
         </div> 
        </div>
    );
};

export default MovieCard;