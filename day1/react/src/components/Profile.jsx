const Profile = () => {
  return (
    <div className="profile-container">
      <div className="profile-card">
        <img
          src="https://i.pravatar.cc/150?img=12"
          alt="Profile"
          className=""
        />

        <h2 className="text-center text-red-300 bg-amber-800">Akash Dhaigude</h2>
        <p className="">MERN Stack Developer</p>

        <p className="">
          Passionate developer who loves building modern
          web applications using React, Node.js and MongoDB.
        </p>

        <div className="">
          <div>
            <h3>12</h3>
            <span>Projects</span>
          </div>
          <div>
            <h3>8</h3>
            <span>Skills</span>
          </div>
          <div>
            <h3>5</h3>
            <span>Certificates</span>
          </div>
        </div>

        <button className="">View Profile</button>
      </div>
    </div>
  );
};

export default Profile;