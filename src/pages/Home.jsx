import React from "react";
import ds1 from "../assets/ds1.jpg";

function Home() {
  return (
    <>
      <section style={{ padding: "40px", textAlign: "center" }}>
      <h1>Home</h1>
      <img src={ds1} alt="Dress" width="100" />
      </section>
      <section style={{padding:"40px",textAlign:"center"}}>
        <h1>Elegance Boutique</h1>
        <p>Your destination for trendy & traditional fashion</p>
      </section>
      <section style={{padding:"40px",textAlign:"center",backgroundColor:"lavender"}}>
         <h1>New Arrivals</h1>
         <p>Discover the latest collection of dresses crafted with style,comfort and elegance.Perfect for every occasion</p>
      </section>
      <section style={{padding:"20px",textAlign:"center",backgroundColor:"lightpink"}}>
        <h1>Why Shop With Us?</h1>
        <ul>
          <li>✔️ Premium quality fabrics</li>
          <li>✔️ Trendy & traditional design</li>
          <li>✔️ Affordable prices</li>
          <li>✔️ Easy returns & fast delivery</li>
        </ul>
      </section>
    </>
  );
}

export default Home;
