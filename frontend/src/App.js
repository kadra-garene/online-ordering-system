import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Payment from "./pages/Payment";
import OrderTracking from "./pages/OrderTracking";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Payment />} />
        <Route path="/track-order" element={<OrderTracking />} />
      </Routes>
    </Router>
  );
}

export default App;
