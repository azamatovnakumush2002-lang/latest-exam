import { useEffect, useState } from "react";
import Icons from "../icons/icons";

const Body = ({ users }) => {
    const [sortedUsers, setSortedUsers] = useState(users);

    useEffect(() => {
        setSortedUsers(users);
    }, [users]);

    const sortBy = (field, order) => {
        const sorted = [...sortedUsers].sort((a, b) => {
            if (order === "asc") {
                return (a[field] || 0) - (b[field] || 0);
            } else {
                return (b[field] || 0) - (a[field] || 0);
            }
        });

        setSortedUsers(sorted);
    };
    return (
        <div>
            <table style={{ borderRadius: "30px" }} className='table'>
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Name</th>
                        <th>Country</th>
                        <th>Age</th>
                        <th>
                            Skills{" "}
                            <button
                                className='strelka-button'
                                onClick={() => sortBy("skillsRating", "desc")}
                            >
                                △
                            </button>
                            <button
                                className='strelka-button'
                                onClick={() => sortBy("skillsRating", "asc")}
                            >
                                ▽
                            </button>
                        </th>
                        <th>Activity</th>
                        <th>Contests</th>
                        <th>Battles</th>
                        <th>Streak</th>
                        <th>
                            Keepcoin{" "}
                            <button
                                className='strelka-button'
                                onClick={() => sortBy("skillsRating", "desc")}
                            >
                                △
                            </button>
                            <button
                                className='strelka-button'
                                onClick={() => sortBy("skillsRating", "asc")}
                            >
                                ▽
                            </button>
                        </th>
                        <th>Last seen</th>
                    </tr>
                </thead>

                <tbody>
                    {sortedUsers.map((user) => (
                        <tr key={user.id}>
                            <td
                                className='imgandname'
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                }}
                            >
                                <img
                                    className='avatar-img'
                                    src={user.avatar}
                                    width='40'
                                    style={{
                                        borderRadius: "50%",
                                        margin: "5px",
                                    }}
                                />
                                {user.username}
                            </td>

                            <td>
                                {user.firstName || "-"} {user.lastName || "-"}
                            </td>

                            <td>
                                <Icons.earthIcon />
                            </td>
                            <td>{user.age || "-"}</td>
                            <td>{user.skillsRating}</td>
                            <td>{user.activityRating}</td>
                            <td>
                                <Icons.rewardIcon />
                            </td>
                            <td>
                                <Icons.battleIcon />
                            </td>
                            <td>
                                <Icons.fireIcon /> {user.streak || 0}
                            </td>
                            <td>
                                <Icons.coinsIcon /> {user.kepcoin || 0}
                            </td>
                            <td>{user.lastSeen || "-"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Body;
