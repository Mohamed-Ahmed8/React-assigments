const UserList = ({users}) => {
    return (
        <div>
            <h1>Users List</h1>
            {
                users.length > 0 ? (
                    <div>
                        <ul>
                            {
                                users.map(user => (
                                    <li key={user.id}>{user.name} ({user.email})</li>

                                ))
                                
                            }
                        </ul>
                        </div>

                ): <p> Not Found Users </p>
            }

        </div>
    )

}
export default UserList;