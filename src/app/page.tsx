import AurkaThinkingSection from "@/components/AurkaThinkingSection";
import CommandLayer from "@/components/CommandLayer";
import FeatureEcosystem from "@/components/FeatureEcosystem";
import FocusModeSection from "@/components/FocusModeSection";
import GlobalFooter from "@/components/GlobalFooter";
import Hero from "@/components/Hero";
import LiveIntelligenceDashboard from "@/components/LiveIntelligenceDashboard";
import NeuralArchitectureScene from "@/components/NeuralArchitectureScene";
import SystemArchitecture from "@/components/SystemArchitecture";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <Hero></Hero>
      <AurkaThinkingSection></AurkaThinkingSection>
      <FocusModeSection></FocusModeSection>
      <CommandLayer></CommandLayer>
      <LiveIntelligenceDashboard></LiveIntelligenceDashboard>
      <SystemArchitecture></SystemArchitecture>
      <NeuralArchitectureScene></NeuralArchitectureScene>
      <FeatureEcosystem></FeatureEcosystem>
      <GlobalFooter></GlobalFooter>
    </div>
  );
}
