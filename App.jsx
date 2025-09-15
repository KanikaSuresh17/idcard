import { useState } from "react";
import User from "./User";

function App() {
  const [CName, setCName] = useState("");
  const [Slogan, setSlogan] = useState("");
  const [Name, setName] = useState("");
  const [Position, setPosition] = useState("");
  const [Mobile, setMobile] = useState("");
  const [Email, setEmail] = useState("");
  const [Website, setWebsite] = useState("");
  const [Address, setAddress] = useState("");
  const [Photo, setPhoto] = useState("");

  return (
    <>
      <div className="main">
        <h1>Company Details Form</h1>

        Company Name:
        <input type="text"value={CName} onChange={(e) => setCName(e.target.value)}/><p></p>

        Company Slogan:
        <input type="text"value={Slogan} onChange={(e) => setSlogan(e.target.value)}/><p></p>

        Name:<input type="text"value={Name} onChange={(e) => setName(e.target.value)}/><p></p>

        Position:
        <input type="text" value={Position} onChange={(e) => setPosition(e.target.value)}/><p></p>

        Mobile:
        <input type="text"value={Mobile} onChange={(e) => setMobile(e.target.value)}/><p></p>

        Email:
        <input type="email"value={Email} onChange={(e) => setEmail(e.target.value)}/><p></p>

        Website:
        <input type="text"value={Website}onChange={(e) => setWebsite(e.target.value)}/><p></p>

        Address:
        <input type="text"value={Address}onChange={(e) => setAddress(e.target.value)}/><p></p>

        Photo:
        <input type="file"onChange={(e) => setPhoto(e.target.files[0])}/><p></p>
      </div>

      <div>
        <User
          CName={CName}
          Slogan={Slogan}
          Name={Name}
          Position={Position}
          Mobile={Mobile}
          Email={Email}
          Website={Website}
          Address={Address}
          Photo={Photo}
        />
      </div>
    </>
  );
}

export default App;
