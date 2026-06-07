import HeroRightContent from "../components/HeroRightContent";
import intro from "../assets/intro.svg";
import Feature from "../components/Feature";
import "../css/Home.css";

function Home() {
  return (
    <div>
      <div className="flex flex-col-reverse md:flex-row-reverse items-center justify-between min-h-[85vh] w-full overflow-hidden bg-white">
        <div className="w-full md:w-1/2 flex justify-end items-center h-full">
          <img
            src={intro}
            alt="sanad intro"
            className="w-full md:max-w-none h-auto object-contain ml-0 pl-0"
          />
        </div>

        <div className="w-full md:w-1/2 flex justify-start pr-6 md:pr-16 lg:pr-24 py-8">
          <HeroRightContent />
        </div>
      </div>
      <div>
        <Feature></Feature>
      </div>
    </div>
  );
}

export default Home;
