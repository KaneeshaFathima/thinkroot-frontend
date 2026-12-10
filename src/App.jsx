import Navbar from "./components/Navbar";
import HeroSection from "./components/Hero";
import{BrowserRouter as Router, Routes , Route} from 'react-router-dom'
import ProgrammesSection from "./components/Programmes";
import ParentForm from "./components/ParentForm";
import ContactUs from "./components/ContactUs";
import WhatsappButton from './components/WhatsappButton';



export default function App() {
 return (
    <>

     <Router>
       <Routes>
         <Route
            path="/" 
           element={
             <div>
               <Navbar />
               <HeroSection />
               <ProgrammesSection />
               <ContactUs/>
              
              </div>
            }
         />
        <Route path="/enquiry" element={<ParentForm />} />
       </Routes>
     </Router>
      <WhatsappButton/>
   </>
  );
}
