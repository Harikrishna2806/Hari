import Welcome from "./components/welcome.jsx";
import Workshop from "./components/example.jsx";
import Greeting from "./components/props.jsx";
import Counter from "./components/counter.jsx";
import Form from "./react.sng/forms.jsx";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return(
    <BrowserRouter>
    <nav>
    <Link to="/form"></Link>
    </nav>

    <Routes>
      <Route path="/form" element={<Form/>}/>
    </Routes>

    {/* These will show on every page because they are outside <Routes> */}
    <Welcome/>
    <Workshop/>
    <Greeting/>
    <Counter/>
    </BrowserRouter>
  )
  
}
export default App;