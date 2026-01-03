import User from './components/User';
import WithLogger from './components/WithLogger';
function App() {
  
  const UserLogger = WithLogger(User);

  return (
    <>
    <UserLogger name= "Ranjeeth"/>
    </>
    
  )
}

export default App
