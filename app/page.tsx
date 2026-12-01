import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Sizes from "@/components/Sizes";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Sectors from "@/components/Sectors";

export default function Home() {
  return (<><Navbar /><main><Hero /><Sectors /><Services /><Services /><Sizes /><Process /><Contact /></main></>);
}
