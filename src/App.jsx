import Card from './components/Card';
import Navbar from './components/navbar';
const users = [
  {
    Image: "https://plus.unsplash.com/premium_photo-1757100707921-070878fe3796?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyMHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600",
    Username: "Kuldeep",
    Passion: "Writer",
    Status: "Platinum User",
    About: "I'm passionate about writing and love expressing my thoughts through words."
  },
  {
    Image: "https://images.unsplash.com/photo-1761977317692-4561ab4845e4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyNHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600",
    Username: "Riya",
    Passion: "Singer",
    Status: "Gold User",
    About: "I’m a singer who enjoys creating melodies that touch people’s hearts."
  },
  {
    Image: "https://images.unsplash.com/photo-1741732311355-808c468deb4e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0MHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600",
    Username: "Aarav",
    Passion: "Photographer",
    Status: "Silver User",
    About: "I capture life’s most beautiful moments through my camera lens."
  },
  {
    Image: "https://images.unsplash.com/photo-1761995912979-c3646524391b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1OHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600",
    Username: "Meera",
    Passion: "Dancer",
    Status: "Platinum User",
    About: "Dancing is my way of expressing emotions and telling stories without words."
  },
  {
    Image: "https://images.unsplash.com/photo-1761914850175-7e99abaad722?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1NXx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=60&w=600",
    Username: "Harsh",
    Passion: "Painter",
    Status: "Gold User",
    About: "I love painting and bringing my imagination to life with colors."
  }
];
const App = () => {
  return (
    <>
      <Navbar />
      <div className="parent">
        {users.map((data,idx) => {
          return <Card Username={data.Username}
            Image={data.Image}
            Status={data.Status}
            Passion={data.Passion}
            About={data.About} 
            key={idx}/>
        })}
      </div>
    </>
  )
}

export default App
