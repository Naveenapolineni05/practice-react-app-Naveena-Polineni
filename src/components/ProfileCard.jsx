import React from "react";

function ProfileCard(props) {
let name = props.name;
let age = props.age;
let bio = props.bio;

return(
    <div className="profile">
        <p>Name : {name}</p>
        <p>Age : {age}</p>
        <p>Bio : {bio}</p>
    </div>
);

}
export default ProfileCard;