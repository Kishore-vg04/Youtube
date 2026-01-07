import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Categorybar from '../components/Categorybar';
import Listvideos from '../components/Listvideos';
import Navbar from '../components/Navbar';

function Home() {
  const [active, setActive] = useState("All");
  const [isopen, setisopen] = useState(true); 

  // Toggle function to pass to Navbar
  const Handlesidebar = () => {
    setisopen((prev) => !prev);
  };

  return (
    <div style={{ backgroundColor: 'black' }}>
      <Navbar Handlesidebar={Handlesidebar} /> {/* pass function to Navbar */}
      {isopen && <Sidebar />} {/* conditionally render sidebar */}
      <Categorybar active={active} setActive={setActive} />
      <Listvideos active={active} />
    </div>
  );
}

export default Home;
