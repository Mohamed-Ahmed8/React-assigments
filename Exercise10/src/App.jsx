import UserList from "./UserList";

const App = () => {
  
  const users = [
    {id: 1, name: 'Mohamed', email: 'Mohamed123@hotmail.com'},
    {id: 2, name: 'Yahye', email: 'Yahye@gmail.com'},
    {id: 3, name: 'Maryam', email: 'Maryam64@hotmail.com'}
  ]
  
 return (
  <UserList users = {users} />

 )

}
export default App;