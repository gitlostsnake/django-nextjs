import Header from "../components/Header";
import Footer from "../components/Footer";
import { Hero } from "../components/Hero";
import { PillarCard } from "../components/PillarCard";
import { CaseCard } from "../components/CaseCard";
import { CTAContact } from "../components/CTAContact";


export default function Page() {
return (
<div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-white text-slate-800">
<Header />
<Hero />


    {/* Services */}
    <section id="services" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
            <div className="mb-10 flex items-end justify-between">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">What We Do</h2>
                <span className="text-slate-500">Django • Docker • NEXTjs</span>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
                <PillarCard title="Research & Development" desc="De-risk ideas with experiments, PoCs, and prototypes. Validate feasibility before you invest at scale." />
                <PillarCard title="Custom Software Engineering" desc="Build robust, secure, and scalable systems using modern stacks and cloud-native patterns." />
                <PillarCard title="Consulting & Delivery" desc="Partner with your teams to solve complex challenges and ship outcomes on time." />
            </div>
        </div>
    </section>


    {/* Case Studies */}
    <section id="work" className="py-16 md:py-24 bg-gradient-to-b from-white to-slate-50">
        <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">Featured Work</h2>
            <div className="grid md:grid-cols-3 gap-6">
                <CaseCard title="AI-Assisted Clinical Research" desc="NLP pipeline turning free-text notes into structured signals for trial analytics." tag="Healthcare • AI" />
                <CaseCard title="Telemetry at Scale" desc="Event-driven platform processing billions of records with sub-second insights." tag="IoT • Data" />
                <CaseCard title="Prototype → Production" desc="From greenfield concept to first release in 10 weeks with reliability baked-in." tag="R&D • Delivery" />
            </div>
        </div>
    </section>


    <CTAContact />
    <Footer />
</div>
);
}