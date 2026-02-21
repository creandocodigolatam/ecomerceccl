import React from "react";

const App = () => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "20px",
      }}
    >
      {/* Logo estilo YouTube */}
      <svg
        width="60"
        height="40"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="24" height="24" rx="5" fill="#FF0000" />
        <polygon points="10,8 16,12 10,16" fill="white" />
      </svg>

      {/* Nombre */}
      <h1
        style={{
          fontFamily: "Arial, sans-serif",
          fontWeight: "bold",
          margin: 0,
        }}
      >
        Creando código Latam
      </h1>
    </div>
  );
};

export default App;
