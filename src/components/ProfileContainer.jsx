import React from "react";
import ProfileCard from "./profileCard";

function ProfileContainer() {

    let userList = [
        {
            name: "Alex",
            age: 25,
            bio: "A software engineer who loves hiking"
        },
        {
            name: "Taylor",
            age: 30,
            bio: "A designer passionate about photography"
        },
        {
            name: "Ram",
            age: 37,
            bio: "An actor passionate about acting"
        }
    ];

    return (
        <div >
            <h2>User Profiles</h2>
            <div className="container">
                {userList.map(user => <ProfileCard
                    name={user.name}
                    age={user.age}
                    bio={user.bio}
                />)}
            </div>
        </div>
    );
}

export default ProfileContainer;