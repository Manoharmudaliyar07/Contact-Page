import "./App.css";
import Navigation from "./components/Navigation";
import ContactHeader from "./components/ContactHeader";
import ContactForm from "./components/ContactForm";

function App() {
  return (
    <>
      <main className="main_container">
        <Navigation></Navigation>
        <ContactHeader></ContactHeader>
        <ContactForm></ContactForm>
      </main>
    </>
  );
}

export default App;
