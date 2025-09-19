import { Component } from 'react';
import './App.css'
import Navbar from './components/Navbar';
import News from './components/news';
import Description from './components/Description';


class App extends Component{
  render()
  {
    return(
      <>
          <Navbar/>
          <News pageSize={3}/>
        </>
    )
  }
}
export default App;