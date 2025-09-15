function User({ CName, Slogan, Name, Position, Email, Address, Mobile, Website, Photo }) {
  return (
    <>
    <div class="main">
      <div id="header">
        <div>{CName}</div>
        <div>{Slogan}</div>
      </div>

      <div id="middle">
        <div>
          {Photo && <img src={URL.createObjectURL(Photo)} alt="User" width="100" />}
        </div>
        <div>Name: {Name}</div>
        <div>Position: {Position}</div>
        <div>Email: {Email}</div>
        <div>Address: {Address}</div>
        <div>Mobile: {Mobile}</div>
      </div>

      <div id="footer">
        <div>Website: {Website}</div>
      </div>
      </div>
    </>
  );
}

export default User;
