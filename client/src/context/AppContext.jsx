import React, { createContext, useContext, useEffect, useState } from "react";
import { jobsData } from "../assets/assets";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);
  const [showRecruiterLogin, setShowRecruiterLogin] = useState(false);

  const [searchFilter, setSearchFilter] = useState({
    query: '',
    categoryArray: [],
    locationArray: [],
    levelArray: [],
    locationValue: ''
  });

  const [isSearched, setIsSearched] = useState(false);

  useEffect(() => {
    setJobs(jobsData);
  }, []);

  return (
    <AppContext.Provider
      value={{
        jobs,
        setJobs,
        searchFilter,
        setSearchFilter,
        isSearched,
        setIsSearched,
        showRecruiterLogin,
        setShowRecruiterLogin
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
