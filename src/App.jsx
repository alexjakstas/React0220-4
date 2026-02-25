import data from "./data.json"
import './App.css'
import Card from "./Components/Card"

function App() {
  return (
<div className="container mt-4">
  <div className="row">
    {data.map((employee) => 
    <div className="col-md-4" key={employee.id}>
<Card item={employee}/>
    </div>
    )};
  </div>

</div>
  )
}

export default App
