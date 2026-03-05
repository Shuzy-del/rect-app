import Avatar from './Avatar';

function TeamMemberCard({ name, role, image, email }) {
  return (
    <div className="team-card">
      <Avatar image={image} name={name} />
      <div className="member-info">
        <h3>{name}</h3>
        <p className="role">{role}</p>
        <p className="email">{email}</p>
      </div>
    </div>
  );
}

export default TeamMemberCard;