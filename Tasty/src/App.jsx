import {Home} from "./pages/Home/home";
import { Navbar } from "../src/components/layouts/Navbar/navbar";

export function App() {
  return (
    <div>
      <Navbar/>
      <Home />
    </div>
  );
}