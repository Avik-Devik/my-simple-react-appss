function BioData(props) {
    // DESTRUCTURING 
    const {name, email, number, linkedin, facebook, twitter, skills} = props;
    return (
        <div className="bio-data">
        <div className="personal-info">
            <h2>{name}</h2>
            <p>Email: {email}</p>
            <p>Phone: {number}</p>
        </div>
        <div className="social-media">
            <h3>Social Media</h3>
            <p>linkedin: {linkedin}</p>
            <p>facebook: {facebook}</p>
            <p>twitter: {twitter}</p>
        </div>
        <div className="skills">
            <h3>Skills</h3>
            <ul>
                {skills.map(skill => (
                    <li>{skill}</li>
                ))}
            </ul>
        </div>
    </div>
    )
}

export default BioData;