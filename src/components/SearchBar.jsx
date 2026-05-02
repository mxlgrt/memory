import React from "react";

function SearchBar() {
  return (
    <form action="">
      <input
        type="text"
        className="border-2 border-[#00D390] rounded-md p-2 w-[300px] text-white focus:outline outline-offset-2 focus:outline-[#00D390]"
        placeholder="Search Movies..."
      />
      <button
        className="bg-[#00D390] text-[#004836] px-3 py-2 font-bold rounded-md cursor-pointer ml-3 hover:bg-[#00B87C]"
        type="submit"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
