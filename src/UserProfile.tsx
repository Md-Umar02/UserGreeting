import { useContext } from "react";
import UserContext from "./UserContext";

function UserProfile() {
    const user = useContext(UserContext);
    return (
        <h1>Welcome back, {user}!</h1>
    )
}

export default UserProfile;