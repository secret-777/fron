import { useEffect, useState } from "react";
import socket from "./socket";
import "./App.css";

function App() {
  const [users, setUsers] = useState([
  
  ])
  const [me, setMe] = useState({ name: "Azim", x: 700, y: 0, score: 0 })

  useEffect(() => {
    // Serverdan xabar kelganda
    socket.emit("join", me);

    // Klaviatura hodisasini kuzatish
    const handleKeyDownW = (e) => {
      if (e.key.toLowerCase() === "w") {
        socket.emit("w", {...me, x: me.x - 5});
        console.log("⬆️ W bosildi, emit jo‘natildi!");
      }
    };
    const handleKeyDownS = (e) => {
      if (e.key.toLowerCase() === "s") {
        socket.emit("s", { message: "Erik + Bilol = ✅❤️" });
        console.log("⬆️ S bosildi, emit jo‘natildi!");
      }
    };

    const handleKeyDownA = (e) => {
      if (e.key.toLowerCase() === "a") {
        socket.emit("a", { message: "Erik + Bilol = ✅❤️" });
        console.log("⬆️ A bosildi, emit jo‘natildi!");
      }
    };

    const handleKeyDownD = (e) => {
      if (e.key.toLowerCase() === "d") {
        socket.emit("d", { message: "Erik + Bilol = ✅❤️" });
        console.log("⬆️ D bosildi, emit jo‘natildi!");
      }
    };
    

    window.addEventListener("keydown", handleKeyDownW);
    window.addEventListener("keydown", handleKeyDownS);
    window.addEventListener("keydown", handleKeyDownA);
    window.addEventListener("keydown", handleKeyDownD);

    return () => {
      socket.off("message");
      window.removeEventListener("keydown", handleKeyDownW);
      window.removeEventListener("keydown", handleKeyDownS);
      window.removeEventListener("keydown", handleKeyDownA);
      window.removeEventListener("keydown", handleKeyDownD);
    };
  }, []);

  useEffect(() => {
    socket.on('userConnected', (usersList) => {
      setUsers(usersList)
      console.log("USER LIST:", usersList);

    })
  }, [])

  return (
    <div className="text-center m-10 relative">
      {
        users.map((item, index) => (
          <div key={index} className={`rounded-full size-12 absolute top-[${item.y}px] left-[${item.x}px] bg-red-400`}>{item?.name}</div>
        ))
      }
    </div>
  );
}

export default App;
