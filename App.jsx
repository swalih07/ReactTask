import Blogs from "./componenet/Blogs";
import { Routes,Route } from "react-router-dom";
import Counter from "./componenet/Higher";
function App() {
  return(
    <div>
      <Counter />
      <Routes>
        <Route path="/Blogs" element={<Blogs/>} />
      </Routes>
      
      
    </div>
  )
}

  
export default App;
