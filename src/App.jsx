import { useState } from "react";

const cartas = [
  { id: 1, nombre: "Dragón", tipo: "Fuego",  poder: 95, emoji: "🐉" },
  { id: 2, nombre: "Mago",   tipo: "Magia",  poder: 70, emoji: "🧙" },
  { id: 3, nombre: "Gato",   tipo: "Normal", poder: 30, emoji: "🐱" },
  { id: 4, nombre: "Golem",  tipo: "Tierra", poder: 88, emoji: "🗿" },
  { id: 5, nombre: "Sirena", tipo: "Agua",   poder: 60, emoji: "🧜" },
  { id: 6, nombre: "Fénix",  tipo: "Fuego",  poder: 99, emoji: "🔥" },
];

function Carta({ nombre, tipo, poder, emoji, alSeleccionar }) {
  const [likes, setLikes] = useState(0);

  // 1. DICCIONARIO DE COLORES DINÁMICOS
  // Le damos una identidad visual a cada "Tipo"
  const coloresPorTipo = {
    Fuego: "#FF6B6B",  // Rojo vibrante
    Magia: "#B49CFF",  // Púrpura místico
    Normal: "#A0AEC0", // Gris plata
    Tierra: "#D69E2E", // Ámbar/Tierra
    Agua: "#4FD1C5",   // Cian/Agua
  };
  
  // Si el tipo no está en el diccionario, usa el color celeste por defecto
  const colorTema = coloresPorTipo[tipo] || "#61DAFB";

  return (
    <div 
      style={{ 
        // Efecto carta con degradado y borde dinámico superior
        background: "linear-gradient(145deg, #1A253F 0%, #121A30 100%)",
        border: "1px solid rgba(255,255,255,0.05)", 
        borderTop: `4px solid ${colorTema}`, // <--- Color dinámico aquí
        borderRadius: "16px", 
        padding: "24px", 
        margin: "12px", 
        minWidth: "240px", 
        transition: "all 0.3s ease",
        cursor: "pointer",
        boxShadow: "0 8px 20px rgba(0,0,0,0.4)",
        display: "flex",
        flexDirection: "column"
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
        e.currentTarget.style.boxShadow = `0 15px 25px ${colorTema}33`; // Brillo dinámico
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0) scale(1)";
        e.currentTarget.style.boxShadow = "0 8px 20px rgba(255, 255, 255, 0.4)";
      }}
    >
      <div style={{ fontSize: "3.5rem", textAlign: "center", marginBottom: "8px", textShadow: "0 4px 8px rgba(0,0,0,0.3)" }}>
        {emoji}
      </div>
      <h3 style={{ margin: "0 0 16px 0", fontSize: "1.6rem", textAlign: "center", color: "#FFFFFF", letterSpacing: "0.5px" }}>
        {nombre}
      </h3>
      
      {/* 2. MEJORA DE CONTRASTE EN LAS ESTADÍSTICAS */}
      <div style={{ 
        background: "rgba(0, 0, 0, 0.25)", // Fondo más oscuro para hacer resaltar la letra
        padding: "12px", 
        borderRadius: "10px", 
        marginBottom: "16px",
        border: "1px solid rgba(255,255,255,0.05)"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
          <span style={{ color: "#A0AEC0", fontSize: "0.95rem" }}>Tipo:</span>
          {/* El tipo se pinta del color de su tema */}
          <strong style={{ color: colorTema, fontSize: "0.95rem", textTransform: "uppercase", letterSpacing: "1px" }}>{tipo}</strong>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "#A0AEC0", fontSize: "0.95rem" }}>Poder:</span>
          <strong style={{ color: "#FFFFFF", fontSize: "0.95rem" }}>{poder}</strong>
        </div>
      </div>
      
      {/* Etiqueta Legendaria mejorada */}
      <div style={{ minHeight: "24px", marginBottom: "16px", textAlign: "center" }}>
        {poder > 80 && (
          <span style={{ 
            background: "linear-gradient(90deg, transparent, rgba(255, 138, 107, 0.15), transparent)", 
            color: "#FF8A6B", 
            fontWeight: "800", 
            fontSize: "0.85rem", 
            letterSpacing: "2px",
            padding: "4px 0",
            display: "block",
            textTransform: "uppercase"
          }}>
            ⚡ Legendaria
          </span>
        )}
      </div>

      <div style={{ display: "flex", gap: "10px", marginTop: "auto" }}>
        {/* Botón principal pintado con el color del tipo */}
        <button 
          onClick={(e) => {
            e.stopPropagation(); // Evita conflictos si haces clic muy rápido
            alSeleccionar({ nombre, tipo, poder, emoji, colorTema });
          }}
          style={{ 
            flex: 1,
            padding: "12px", 
            cursor: "pointer", 
            borderRadius: "8px",
            background: colorTema,
            border: "none",
            color: "#0B1020",
            fontWeight: "bold",
            fontSize: "0.95rem",
            transition: "opacity 0.2s"
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = "0.8"}
          onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
        >
          Ver carta
        </button>

        <button 
          onClick={(e) => {
            e.stopPropagation();
            setLikes(likes + 1);
          }}
          style={{ 
            padding: "10px 16px", 
            cursor: "pointer", 
            borderRadius: "8px", 
            background: "rgba(255,255,255,0.05)", 
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#FFFFFF",
            fontWeight: "bold",
            transition: "all 0.2s"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255, 107, 107, 0.1)";
            e.currentTarget.style.borderColor = "#FF6B6B";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255,255,255,0.05)";
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
          }}
        >
          ❤️ {likes}
        </button>
      </div>
    </div>
  );
}

function App() {
  const [cartaAmpliada, setCartaAmpliada] = useState(null);

  const manejarSeleccion = (carta) => {
    alert("Elegiste: " + carta.nombre); 
    setCartaAmpliada(carta);
  };

  return (
    <div style={{ padding: "40px 20px", color: "#FFFFFF", fontFamily: "'Inter', system-ui, sans-serif", minHeight: "100vh", background: "#0B1020" }}>
      <h1 style={{ textAlign: "center", color: "#FFFFFF", marginBottom: "40px", fontSize: "3rem", fontWeight: "800", letterSpacing: "-1px" }}>
        Galería de <span style={{ color: "#61DAFB" }}>Cartas</span>
      </h1>
      
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center", maxWidth: "1100px", margin: "0 auto" }}>
        {cartas.map((carta) => (
          <Carta 
            key={carta.id} 
            nombre={carta.nombre}
            tipo={carta.tipo}
            poder={carta.poder}
            emoji={carta.emoji}
            alSeleccionar={manejarSeleccion} 
          />
        ))}
      </div>

      {cartaAmpliada && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(11, 16, 32, 0.9)", 
          backdropFilter: "blur(8px)", 
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000
        }}>
          <div style={{
            background: "linear-gradient(145deg, #1A253F 0%, #121A30 100%)",
            padding: "40px 30px",
            borderRadius: "24px",
            textAlign: "center",
            borderTop: `6px solid ${cartaAmpliada.colorTema}`, // Usa el color del tema en el modal
            boxShadow: `0 20px 50px ${cartaAmpliada.colorTema}22`, // Brillo difuminado
            width: "90%",
            maxWidth: "400px",
            animation: "rise 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)"
          }}>
            
            <div style={{ fontSize: "7rem", margin: "-20px 0 10px 0", filter: "drop-shadow(0 10px 15px rgba(0,0,0,0.5))" }}>
              {cartaAmpliada.emoji}
            </div>
            
            <h2 style={{ fontSize: "3rem", margin: "0 0 24px 0", color: "#FFFFFF", letterSpacing: "-1px", fontWeight: "800" }}>
              {cartaAmpliada.nombre}
            </h2>
            
            <div style={{ display: "flex", justifyContent: "center", gap: "16px", marginBottom: "32px" }}>
              <div style={{ background: "rgba(0,0,0,0.3)", padding: "12px 24px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ color: "#A0AEC0", marginRight: "8px", fontSize: "0.9rem" }}>TIPO</span> 
                <strong style={{ color: cartaAmpliada.colorTema, textTransform: "uppercase", letterSpacing: "1px" }}>{cartaAmpliada.tipo}</strong>
              </div>
              <div style={{ background: "rgba(0,0,0,0.3)", padding: "12px 24px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ color: "#A0AEC0", marginRight: "8px", fontSize: "0.9rem" }}>PODER</span> 
                <strong style={{ color: "#FFFFFF", fontSize: "1.1rem" }}>{cartaAmpliada.poder}</strong>
              </div>
            </div>
            
            {cartaAmpliada.poder > 80 ? (
              <div style={{ 
                background: "linear-gradient(90deg, #FF8A6B, #FFD27F)", 
                color: "#0B1020", 
                padding: "12px 30px", 
                borderRadius: "12px", 
                fontWeight: "900", 
                fontSize: "1.2rem",
                letterSpacing: "2px",
                margin: "0 auto 30px auto",
                display: "inline-block",
                boxShadow: "0 6px 20px rgba(255, 138, 107, 0.4)"
              }}>
                ⚡ LEGENDARIA
              </div>
            ) : (
              <div style={{ height: "73px" }}></div>
            )}

            <div>
              <button 
                onClick={() => setCartaAmpliada(null)}
                style={{
                  background: cartaAmpliada.colorTema,
                  color: "#0B1020",
                  padding: "14px 40px",
                  fontSize: "1.1rem",
                  fontWeight: "900",
                  cursor: "pointer",
                  borderRadius: "12px",
                  border: "none",
                  transition: "transform 0.1s",
                  width: "100%"
                }}
                onMouseDown={(e) => e.currentTarget.style.transform = "scale(0.96)"}
                onMouseUp={(e) => e.currentTarget.style.transform = "scale(1)"}
              >
                Volver a la galería
              </button>
            </div>

          </div>
        </div>
      )}

      <style>{`
        @keyframes rise {
          from { opacity: 0; transform: translateY(30px) scale(0.90); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}

export default App;