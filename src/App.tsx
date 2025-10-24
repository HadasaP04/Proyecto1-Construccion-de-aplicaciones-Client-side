import React from "react";
import "./App.css";
import { useState } from "react";
import { Home } from "./Pages/Home";
import ShowDetail from "./Pages/ShowDetail";
import "./App.css";

const App: React.FC = () => {
    const [selectedShowId, setSelectedShowId] = useState<number | null>(null);

    const handleBackToHome = () => {
        setSelectedShowId(null);
    };

  return (
   <div className="main-app-container">
            {selectedShowId ? (
                <ShowDetail showId={selectedShowId} onBack={handleBackToHome} /> 
            ) : (
                <Home onSelectShow={setSelectedShowId} />
            )}
        </div>
  );
};

export default App;
