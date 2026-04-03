import styled from "styled-components";

const Card = styled.div`
  background: white;
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  width: 300px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
`;

function App() {
  return (
    <div style={{display:"flex",justifyContent:"center",alignItems:"center",height:"100vh"}}>
      <Card>
        <img src="https://i.pravatar.cc/150" width="120"/>
        <h2>Ivan Petrov</h2>
        <p>Frontend developer</p>
        <button>Contact</button>
      </Card>
    </div>
  );
}

export default App;