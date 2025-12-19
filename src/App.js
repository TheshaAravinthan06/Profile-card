import logo from './logo.svg';
import './App.css';

function ProfileCard(props) {
  const cardStyle = {
    width: "260px",
    backgroundColor: "#fdf6f0",
    borderRadius: "20px",
    padding: "16px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    position: "relative",
    fontFamily: "Arial",
  };

  const imgStyle = {
    width: "100%",
    height: "180px",
    objectFit: "cover",
    borderRadius: "15px",
  };

  const likeBtnStyle = {
    position: "absolute",
    bottom: "15px",
    right: "15px",
    backgroundColor: "#ff6b6b",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    fontSize: "18px",
    cursor: "pointer",
  };

  return (
    <div style={cardStyle}>
      <img src={props.image} alt={props.name} style={imgStyle} />

      <h3>{props.name}</h3>
      <p>{props.bio}</p>
      <p><b>Age:</b> {props.age}</p>

      <button style={likeBtnStyle}>♥</button>
    </div>
  );
}

function App() {
  const containerStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
    padding: "20px",
    backgroundColor: "#f3efe9",
    minHeight: "100vh",
  };

  return (
    <div style={containerStyle}>
      <ProfileCard
        name="Alice"
        age={24}
        bio="Frontend developer who loves UI design."
        image="https://picsum.photos/300/200?1"
      />

      <ProfileCard
        name="Bob"
        age={27}
        bio="Backend developer and tech enthusiast."
        image="https://picsum.photos/300/200?2"
      />

      <ProfileCard
        name="Charlie"
        age={22}
        bio="Computer science student."
        image="https://picsum.photos/300/200?3"
      />

      <ProfileCard
        name="Diana"
        age={25}
        bio="UX designer with creative ideas."
        image="https://picsum.photos/300/200?4"
      />

      <ProfileCard
        name="Ethan"
        age={28}
        bio="Full stack web developer."
        image="https://picsum.photos/300/200?5"
      />

      <ProfileCard
        name="Fiona"
        age={23}
        bio="Tech blogger and content creator."
        image="https://picsum.photos/300/200?6"
      />

      <ProfileCard
        name="George"
        age={26}
        bio="Mobile app developer."
        image="https://picsum.photos/300/200?7"
      />

      <ProfileCard
        name="Hannah"
        age={21}
        bio="UI/UX learner and designer."
        image="https://picsum.photos/300/200?8"
      />
    </div>
  );
}

export default App;



