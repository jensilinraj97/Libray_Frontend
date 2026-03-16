
import './App.css'
import AppComponent from './Components/AppComponent'
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from 'react-toastify';
function App() {
 

  return (
    <>
      <AppComponent/> 
        <ToastContainer />
    </>
  )
}

export default App
