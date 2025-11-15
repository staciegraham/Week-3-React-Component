function App() {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>My Favorite Cartoon Scooby Doo</h1>

      {/* TOP ROW */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        marginBottom: "20px"
      }}>
        <img src="https://th.bing.com/th?q=Scooby+Doo+Characters+Fred&w=120&h=120&c=1&rs=1&qlt=70&o=7&cb=1&pid=InlineBlock&rm=3&ucfimg=1&mkt=en-US&cc=US&setlang=en&adlt=moderate&t=1&mw=247" alt="Top 1" width="200" />
        <img src="https://th.bing.com/th/id/OIP.NGuf6QSniKPS0gWnMQj8FgHaI_?w=145&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" alt="Top 2" width="200" />
      </div>

      {/* BOTTOM ROW */}
      <div style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px"
      }}>
        <img src="https://th.bing.com/th/id/OIP.XPf8kpuzjItGdMoAU7L5fAHaKd?w=127&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" alt="Bottom 1" width="200" />
        <img src="https://th.bing.com/th/id/OIP.esmjlkXho8QS8cKJru7tsAHaHZ?w=161&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1" />
      </div>
    </div>
  );
}

export default App;