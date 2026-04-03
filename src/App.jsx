function App() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "#f3f4f6"
    }}>

      <div style={{
        background: "white",
        padding: "30px",
        borderRadius: "12px",
        textAlign: "center",
        width: "300px",
        boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
      }}>

        <img
          src="https://i.pravatar.cc/150"
          style={{
            width: "120px",
            borderRadius: "50%"
          }}
        />

        <h2>Ivan Petrov</h2>

        <p>Frontend developer</p>

        <button style={{
          background: "#3b82f6",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "8px",
          cursor: "pointer"
        }}>
          Contact
        </button>

      </div>

    </div>
  )
}

export default App