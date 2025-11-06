import PropTypes from "prop-types";
const userData = [
  {
    name: "Alice Johnson",
    city: "New York",
    jobTitle: "Frontend Developer",
    isOnline: true,
    skillset: ["JavaScript", "React", "HTML", "CSS", "TypeScript"],
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Brian Lee",
    city: "San Francisco",
    jobTitle: "Data Scientist",
    isOnline: false,
    skillset: ["Python", "Pandas", "Scikit-learn", "TensorFlow", "Power BI"],
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Catherine Smith",
    city: "Chicago",
    jobTitle: "Project Manager",
    isOnline: true,
    skillset: ["Agile", "Scrum", "Leadership", "Communication", "JIRA"],
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "David Martinez",
    city: "Austin",
    jobTitle: "Backend Engineer",
    isOnline: false,
    skillset: ["Node.js", "Express", "AWS", "Docker", "PostgreSQL"],
    image: "https://randomuser.me/api/portraits/men/83.jpg",
  },
  {
    name: "Emily Nguyen",
    city: "Seattle",
    jobTitle: "UI/UX Designer",
    isOnline: true,
    skillset: [
      "Figma",
      "Adobe XD",
      "User Research",
      "Wireframing",
      "Prototyping",
    ],
    image: "https://randomuser.me/api/portraits/women/12.jpg",
  },
];

function User(props) {
  return (
    <div className="container">
      <span className={props.isOnline ? "status online" : "status"}>
        {props.isOnline ? "Online" : "Offline"}
      </span>{" "}
      <img className="img" src={props.image} alt="user" />
      <h3>{props.name}</h3>
      <h3>{props.city}</h3>
      <p>{props.jobTitle}</p>
      <div className="btn">
        <button>Message</button>
        <button className="btn-outline">Following</button>
      </div>
      <h6>skill set</h6>
      <ul className="list">
        {props.skillset.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}

const Profile = () => {
  return userData.map((user, index) => (
    <User
      key={index}
      name={user.name}
      city={user.city}
      jobTitle={user.jobTitle}
      skillset={user.skillset}
      isOnline={user.isOnline}
      image={user.image}
    />
  ));
};

export default Profile;

User.propTypes = {
  name: PropTypes.string.isRequired,
  city: PropTypes.string.isRequired,
  jobTitle: PropTypes.string.isRequired,
  skillset: PropTypes.arrayOf(PropTypes.string).isRequired,
  isOnline: PropTypes.bool.isRequired,
  image: PropTypes.string.isRequired
};
