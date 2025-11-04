// const userData = [
//   {
//     name: "Alice Johnson",
//     city: "New York",
//     jobTitle: "Frontend Developer",
//     isOnline: true,
//     skillset: ["JavaScript", "React", "HTML", "CSS", "TypeScript"],
//     image: "https://randomuser.me/api/portraits/women/44.jpg",
//   },
//   {
//     name: "Brian Lee",
//     city: "San Francisco",
//     jobTitle: "Data Scientist",
//     isOnline: false,
//     skillset: ["Python", "Pandas", "Scikit-learn", "TensorFlow", "Power BI"],
//     image: "https://randomuser.me/api/portraits/men/32.jpg",
//   },
//   {
//     name: "Catherine Smith",
//     city: "Chicago",
//     jobTitle: "Project Manager",
//     isOnline: true,
//     skillset: ["Agile", "Scrum", "Leadership", "Communication", "JIRA"],
//     image: "https://randomuser.me/api/portraits/women/65.jpg",
//   },
//   {
//     name: "David Martinez",
//     city: "Austin",
//     jobTitle: "Backend Engineer",
//     isOnline: false,
//     skillset: ["Node.js", "Express", "AWS", "Docker", "PostgreSQL"],
//     image: "https://randomuser.me/api/portraits/men/83.jpg",
//   },
//   {
//     name: "Emily Nguyen",
//     city: "Seattle",
//     jobTitle: "UI/UX Designer",
//     isOnline: true,
//     skillset: [
//       "Figma",
//       "Adobe XD",
//       "User Research",
//       "Wireframing",
//       "Prototyping",
//     ],
//     image: "https://randomuser.me/api/portraits/women/12.jpg",
//   },
// ];

function User() {
  return (
    <div className="container">
      <span className="status">Online</span>
      <img
        className="img"
        src="https://randomuser.me/api/portraits/women/44.jpg"
        alt="user"
      />
      <h3>name</h3>
      <h3>city</h3>
      <p>description</p>
      <div className="btn">
        <button>Message</button>
        <button className="btn-outline">Following</button>
      </div>
      <h6>skillset</h6>
      <ul>
        <li>skill</li>
        <li>skill</li>
        <li>skill</li>
        <li>skill</li>
        <li>skill</li>
        <li>skill</li>
        <li>skill</li>
      </ul>
    </div>
  );
}

const Profile = () => {
  return (
    <>
      <User />
      <User />
      <User />
      <User />
    </>
  );
};

export default Profile;
