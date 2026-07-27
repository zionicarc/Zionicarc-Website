import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import samAbrahamPhoto from '../assets/sam-abraham.jpg';

// Sam Abraham's profile data
const samAbraham = {
    name: 'Sam Abraham',
    subtitle: 'Head IFM Consulting & Advisory',
    image: samAbrahamPhoto,
    bio: `Sam Abraham is a seasoned Integrated Facilities Management (IFM) and Corporate Real Estate professional with over 26 years of leadership experience in delivering strategic workplace, facilities, and property management solutions across diverse industry sectors.

As the Head IFM Consulting & Advisory at Z'ionic Arc, Sam partners with organizations in India and international markets to design, optimize, and transform facility operations that enhance business performance, operational resilience, and workplace experience. His expertise spans IFM strategy, corporate real estate, workplace transformation, engineering services, project management, operational excellence, ESG-aligned practices, and cost optimization.

Having successfully managed large-scale corporate, retail, warehouse, and branch office portfolios exceeding 400,000 sq. ft., and delivered infrastructure projects valued at over ₹10 Crore, Sam combines strategic insight with hands-on operational expertise to help clients achieve measurable business outcomes.

Known for his consultative approach, Sam works closely with business leaders to develop tailored solutions in facilities management, workplace operations, governance, vendor management, compliance, risk mitigation, and service excellence. His leadership is driven by a commitment to innovation, sustainability, continuous improvement, and creating future-ready workplaces that support organizational growth.

At Z'ionic Arc, Sam leads the IFM Consulting & Advisory practice with a clear vision to help organizations build smarter, safer, more efficient, and globally benchmarked workplace environments that create lasting value for businesses and their people.`,
};

// Collaboration section text
const collaborationText = `The collaboration between Joby Sam and Sam Abraham represents a distinctive advantage for Z'ionic Arc's clients. While Joby ensures that every space is designed with purpose, innovation, and user experience at its core, Sam ensures those spaces are operationally efficient, commercially viable, and future-ready throughout their lifecycle.

This integrated approach enables Z'ionic Arc to deliver comprehensive, end-to-end solutions that not only create exceptional spaces but also enhance operational performance, optimize lifecycle costs, improve workplace experiences, strengthen sustainability, and maximize long-term value. Built on a foundation of integrity, innovation, collaboration, and client-centric thinking, their shared vision is to create environments that inspire people, empower businesses, and deliver enduring value for clients across India and global markets.`;

function FounderCard({ name, subtitle, image, bio, reversed = false, imageStyle = {} }) {
    const bioParagraphs = bio ? bio.split('\n\n') : [];

    return (
        <section className="py-20 md:py-28 border-b border-black/10 last:border-0">
            <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch ${reversed ? 'lg:grid-flow-dense' : ''}`}>

                {/* Image Column */}
                <div className={`lg:col-span-5 relative w-full h-[550px] lg:h-[690px] rounded-2xl overflow-hidden bg-gray-50 shadow-2xl ${reversed ? 'lg:col-start-8' : ''}`}>
                    {image ? (
                        <img
                            src={image}
                            alt={name}
                            className="w-full h-full object-cover object-top grayscale-[15%] hover:grayscale-0 transition-all duration-700"
                            style={imageStyle}
                        />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                            <span className="text-sm tracking-widest uppercase">Photo</span>
                        </div>
                    )}
                    {/* Subtle full gradient so bottom of image fades nicely */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                    {/* Black pill block ONLY behind the name + subtitle text */}
                    <div className="absolute bottom-8 left-8 right-8">
                        <div className="inline-block bg-black/80 backdrop-blur-sm rounded-xl px-5 py-4">
                            <h2 className="text-3xl font-light text-white mb-1 leading-tight">{name}</h2>
                            <p className="text-xs font-bold tracking-widest uppercase text-white/70">{subtitle}</p>
                        </div>
                    </div>
                </div>

                {/* Text Column */}
                <div className={`lg:col-span-7 flex flex-col justify-center space-y-8 lg:py-8 ${reversed ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                    <div className="w-12 h-[2px] bg-black/20" />
                    <div>
                        <h3 className="text-3xl md:text-4xl font-light text-black tracking-tight mb-1">{name}</h3>
                        <p className="text-sm font-bold tracking-widest uppercase text-black/50">{subtitle}</p>
                    </div>
                    <div className="space-y-5 text-base md:text-lg font-light text-black/75 leading-relaxed">
                        {bioParagraphs.map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default function AboutFounder() {
    const { settings } = useSite();
    const data = settings.founder;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!data || !settings.showFounder) return null;

    const collaborationParagraphs = collaborationText.split('\n\n');

    return (
        <div className="bg-white min-h-screen pt-24 md:pt-32 font-outfit">
            <Navbar />

            <main className="max-w-[1440px] mx-auto px-6 xl:px-12 2xl:px-24 pb-24">

                {/* Page Header */}
                <div className="mb-16 md:mb-20 flex flex-col items-start gap-4">
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 hover:opacity-60 transition-all font-outfit text-xs font-bold uppercase tracking-widest mb-4 group text-black"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-outfit tracking-tighter leading-[0.9] text-black">
                        Meet Our Leadership
                    </h1>
                    <p className="text-base md:text-lg text-black/50 font-light max-w-xl mt-2">
                        The minds shaping Z'ionic Arc's vision — where purposeful design meets operational excellence.
                    </p>
                </div>

                {/* Founder 1 — Joby Sam */}
                <FounderCard
                    name={data.name}
                    subtitle={data.subtitle}
                    image={data.image}
                    bio={data.bio}
                    reversed={false}
                />

                {/* Founder 2 — Sam Abraham */}
                <FounderCard
                    name={samAbraham.name}
                    subtitle={samAbraham.subtitle}
                    image={samAbraham.image}
                    bio={samAbraham.bio}
                    reversed={true}
                    imageStyle={{ objectPosition: '50% 25%' }}
                />

                {/* Collaboration Banner */}
                <section className="mt-20 md:mt-28 rounded-3xl bg-black text-white px-8 md:px-16 py-16 md:py-20 relative overflow-hidden">
                    {/* Subtle decorative gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 pointer-events-none" />
                    <div className="relative z-10 max-w-4xl mx-auto">
                        <div className="w-10 h-[2px] bg-white/30 mb-8" />
                        <h2 className="text-3xl md:text-4xl font-light tracking-tight mb-8 leading-snug">
                            A Powerful Partnership
                        </h2>
                        <div className="space-y-6 text-base md:text-lg text-white/75 font-light leading-relaxed">
                            {collaborationParagraphs.map((para, idx) => (
                                <p key={idx}>{para}</p>
                            ))}
                        </div>
                    </div>
                </section>

            </main>

            <Footer />
        </div>
    );
}
