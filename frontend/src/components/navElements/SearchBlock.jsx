import React, { useState } from "react";
import { FaSearchengin } from "react-icons/fa6";

const SearchBlock = () => {
  const [serach, setSearch] = useState("");

  return (
    <div className="transition-all duration-300">
      <div className=" border-athens-gray bg-white sm:text-gray-600 sm:bg-gray-100 sm:border-gray-100 border flex flex-row gap-x-2 px-3 items-center p-2 rounded-sm w-full sm:min-w-96">
        <FaSearchengin className="text-lg" />
        <input
          id="search"
          className="outline-0 w-full"
          placeholder="Search for products"
          type="text"
          value={serach}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
      </div>
    </div>
  );
};

export default SearchBlock;
