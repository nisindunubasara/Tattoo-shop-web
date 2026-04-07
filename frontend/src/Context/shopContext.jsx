import React, { createContext, useEffect, useState } from "react";
import { tattoo_list, premiumTattoos, categories_list as categoriesListData } from "../assets/assets";

export const ShopContext = createContext();

const ShopContextProvider = ({ children }) => {

  const currency = "Rs";
  const [tattoos, setTattoos] = useState([]);
  const [premiumTats, setPremiumTats] = useState([]);
  const [search, setSearch] = useState("");
  const [categories_list, setCategories_list] = useState([]);

  useEffect(() => {
    setTattoos(tattoo_list);
    setPremiumTats(premiumTattoos);
    setCategories_list(categoriesListData);
  }, []);

  const value = {
    tattoos,
    premiumTats,
    currency,
    search,
    setSearch,
    categories_list,
  };

  return (
    <ShopContext.Provider value={value}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;