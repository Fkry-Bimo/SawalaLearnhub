import Footer from "@/components/templates/Footer";
import Hero from "@/components/atoms/Hero/index";
import Introduction from "@/components/molecules/IntroductionText/index";
import Navbar from "@/components/molecules/navbar/navbar";
import ProjectCard from "@/components/atoms/Projek/card";
import { Button } from "@/components/ui/button";


export default function Home() {
  return (
    <div className="text-white bg-gradient-to-br from-[#303030] via-[#1A1A1A] to-[#454545] p-10 text-white h-auto">
      <Navbar menuItems={[
        { label: "Home", href: "/" },
        { label: "My Project", href: "/" },
        { label: "Contact", href: "/" }
      ]} />
      <div className="flex-col flex gap-8 mx-13">
        <div>
          <Introduction />
        </div>
        <div>
          <ProjectCard />
        </div>
        <div className="mb-10">
          <Footer />
        </div>
      </div>
    </div>
  );
}
