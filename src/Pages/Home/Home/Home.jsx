import About from "../About/About";
import AcademicActivities from "../AcademicActivities/AcademicActivities";
import AcademicBackground from "../AcademicBackground/AcademicBackground";
import Banner from "../Banner/Banner";
import Contact from "../Contact/Contact";
import LatestPublications from "../LatestPublications/LatestPublications";
import ResearchInterests from "../ResearchInterests/ResearchInterests";
import TechnicalSkills from "../TechnicalSkills/TechnicalSkills";


const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <About></About>
            <ResearchInterests></ResearchInterests>
            <LatestPublications></LatestPublications>
            <AcademicBackground></AcademicBackground>
            <AcademicActivities></AcademicActivities>
            <TechnicalSkills></TechnicalSkills>
            <Contact></Contact>
        </div>
    );
};

export default Home;