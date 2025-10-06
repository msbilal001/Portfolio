import About from "./Componint/About";
import Myservices from "./Componint/Myservices";
import PricePlans from "./Componint/PricePlans";
import Recommendations from "./Componint/Recommendations";
import Education from "./Componint/Education";
import Portfolio from "./Componint/Portfolio";
import Blogs from "./Componint/Blogs";
import Contact from "./Componint/Contact";
import ToggleBar from "./Componint/ToggleBar";

function App() {
  return (
    <div className="sm:text-center">
      <div className="md:w-[1360px] w-full lg:p-0 p-3 flex justify-center flex-col m-auto gap-[28px]">
        <div className="lg:hidden flex">
          <ToggleBar />
        </div>
        <About />
        <Myservices />
        <PricePlans />
        <Recommendations />
        <Education education={true} />
        <Education />
        <Portfolio />
        <Blogs />
        <Contact />
      </div>
    </div>
  );
}

export default App;
