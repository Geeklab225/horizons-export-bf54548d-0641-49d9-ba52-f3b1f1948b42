import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { FolderHeart as HandHeart, Users, BookOpen, ShieldCheck, ArrowRight, Heart } from 'lucide-react';
const Section = ({
  children,
  className = "",
  id
}) => <section id={id} className={`py-12 md:py-20 ${className}`}>
    <div className="container mx-auto px-4">{children}</div>
  </section>;
const Card = ({
  icon,
  title,
  children,
  delay = 0,
  imageSrc,
  imageAlt
}) => <motion.div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col overflow-hidden" initial={{
  opacity: 0,
  y: 20
}} whileInView={{
  opacity: 1,
  y: 0
}} viewport={{
  once: true
}} transition={{
  duration: 0.5,
  delay
}}>
    {imageSrc && <img src={imageSrc} alt={imageAlt} className="w-full aspect-card object-cover" />}
    <div className="p-6 flex flex-col flex-grow">
      <div className="flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full mb-6 mx-auto">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-center mb-3">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300 text-center text-sm flex-grow">{children}</p>
    </div>
  </motion.div>;
const ImpactStoryCard = ({
  imageSrc,
  name,
  story,
  callToAction,
  delay = 0
}) => <motion.div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300" initial={{
  opacity: 0,
  y: 30
}} whileInView={{
  opacity: 1,
  y: 0
}} viewport={{
  once: true
}} transition={{
  duration: 0.5,
  delay
}}>
    <img src={imageSrc} alt={name} className="w-full aspect-card object-cover" />
    <div className="p-6">
      <h3 className="text-2xl font-bold text-primary mb-2">{name}</h3>
      <p className="text-gray-700 dark:text-gray-200 mb-4 text-sm leading-relaxed">{story}</p>
      {callToAction && <Button asChild className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white">
          <a href="https://paypal.com/donate/?hosted_button_id=ckp8nmmvct2q4" target="_blank" rel="noopener noreferrer">{callToAction}</a>
        </Button>}
    </div>
  </motion.div>;
const HeroSectionContent = () => {
  return <motion.div initial={{
    opacity: 0,
    y: -30
  }} animate={{
    opacity: 1,
    y: 0
  }} transition={{
    duration: 0.6
  }}>
      <img alt="Founder of Millions for Missions" className="w-40 h-40 mx-auto mb-6 rounded-full shadow-xl border-4 border-white object-cover aspect-gallery" src="https://horizons-cdn.hostinger.com/bf54548d-0641-49d9-ba52-f3b1f1948b42/fb_img_1763914026769_jpg-1-1YSJ1.png" />
      <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
        Millions for Missions
      </h1>
      <p className="text-xl md:text-2xl opacity-90 mb-10 max-w-3xl mx-auto">
        Providing shelter, quality education, and adapted care to underprivileged children. Together, let's build a better future in the light of Christ. Over 500 children fed daily. 1 dollar per child.
      </p>
      <motion.div className="flex flex-col sm:flex-row justify-center items-center gap-4" initial={{
      opacity: 0,
      y: 20
    }} animate={{
      opacity: 1,
      y: 0
    }} transition={{
      delay: 0.3,
      duration: 0.5
    }}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 shadow-lg px-8 py-3">
          <a href="https://paypal.com/donate/?hosted_button_id=ckp8nmmvct2q4" target="_blank" rel="noopener noreferrer">
            <HandHeart className="mr-2 h-5 w-5" /> Donate
          </a>
        </Button>
        <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10 shadow-lg px-8 py-3">
          <Link to="/about-us">
            Learn More <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </motion.div>
    </motion.div>;
};
const ImpactStoriesSectionContent = () => {
  return <>
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Thanks to Your Support</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Discover how your donations transform lives. Every act counts.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
        <ImpactStoryCard imageSrc="https://storage.googleapis.com/hostinger-horizons-assets-prod/bf54548d-0641-49d9-ba52-f3b1f1948b42/b30b9e891a42e9a5e968ace93b172f04.jpg" name="Chance" story="Chance underwent a successful surgery thanks to the generosity of our donors. His smile is our greatest reward." delay={0.1} />
        <ImpactStoryCard imageSrc="https://storage.googleapis.com/hostinger-horizons-assets-prod/bf54548d-0641-49d9-ba52-f3b1f1948b42/c582d9759b8b1723214b66927cf43549.jpg" name="Christiane" story="Christiane's operation was a success! She is recovering her health and looks to the future with hope." delay={0.2} />
        <ImpactStoryCard imageSrc="https://storage.googleapis.com/hostinger-horizons-assets-prod/bf54548d-0641-49d9-ba52-f3b1f1948b42/d80e08ba9c1b5e80f07e6be845da270a.jpg" name="Abdoul" story="Abdoul has a tumor and needs an urgent operation. We are calling on donors to help him." callToAction="Help Abdoul Now" delay={0.3} />
      </div>
    </>;
};
const AboutUsTeaserSectionContent = () => {
  return <>
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Who We Are</h2>
      <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
        A non-profit organization dedicated to helping children in vulnerable situations. We believe every child deserves a chance to succeed.
      </p>
    </div>
    <div className="grid md:grid-cols-2 gap-12 items-center">
      <motion.div initial={{
        opacity: 0,
        x: -20
      }} whileInView={{
        opacity: 1,
        x: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.5
      }} className="rounded-xl shadow-2xl overflow-hidden">
        <img src="https://storage.googleapis.com/hostinger-horizons-assets-prod/bf54548d-0641-49d9-ba52-f3b1f1948b42/d12e0009c97b5ecbe194950e414b150d.jpg" alt="Millions for Missions volunteers interacting with children" className="w-full h-auto object-cover aspect-card" />
      </motion.div>
      <motion.div initial={{
        opacity: 0,
        x: 20
      }} whileInView={{
        opacity: 1,
        x: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.5
      }}>
        <p className="text-gray-700 dark:text-gray-200 mb-6 leading-relaxed text-lg">
          Thanks to the support of our community and partners, we are committed to providing a stable, secure, and loving environment. Our action is distinguished by comprehensive care, creating lasting opportunities for each child.
        </p>
        <Button asChild variant="link" className="text-primary text-lg p-0 hover:text-primary/80">
          <Link to="/about-us">
            Discover our story <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </motion.div>
    </div>
  </>;
};
const OurMissionSectionContent = () => {
  return <>
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Our Core Mission</h2>
      <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
        To support orphaned and vulnerable children by providing them with the necessary resources to grow and flourish fully in the light of Christ.
      </p>
    </div>
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      <Card icon={<BookOpen size={32} />} title="Quality Education" delay={0.1} imageSrc="https://storage.googleapis.com/hostinger-horizons-assets-prod/bf54548d-0641-49d9-ba52-f3b1f1948b42/25ecbfdf31a0d589187e9ed27f8384c8.jpg" imageAlt="Children in a classroom">
        Access to quality education to ensure a better future and strong foundations.
      </Card>
      <Card icon={<Heart size={32} />} title="Health and Care" delay={0.2} imageSrc="https://storage.googleapis.com/hostinger-horizons-assets-prod/bf54548d-0641-49d9-ba52-f3b1f1948b42/f1c0ce5bbd96ad4fd41872b4aa919435.jpg" imageAlt="Child receiving care">
        Implementation of healthcare and medical follow-up to ensure their physical and mental well-being.
      </Card>
      <Card icon={<Users size={32} />} title="Psychological Well-being" delay={0.3} imageSrc="https://storage.googleapis.com/hostinger-horizons-assets-prod/bf54548d-0641-49d9-ba52-f3b1f1948b42/6cba710a432a7de19fd3033f4318f70d.jpg" imageAlt="Children playing together">
        Emotional and psychological support to help children overcome difficulties and trauma.
      </Card>
      <Card icon={<ShieldCheck size={32} />} title="Spiritual Awakening" delay={0.4} imageSrc="https://storage.googleapis.com/hostinger-horizons-assets-prod/bf54548d-0641-49d9-ba52-f3b1f1948b42/4888d3e10a5ba697087dbaccb0cd3034.jpg" imageAlt="Community sharing a spiritual moment">
        Bringing the light of Christ into families, sharing Christian values, and supporting their spiritual growth.
      </Card>
    </div>
    <div className="text-center mt-12">
      <Button asChild className="bg-primary hover:bg-primary/90">
        <Link to="/our-mission">
          Explore our mission in detail
        </Link>
      </Button>
    </div>
  </>;
};
const GallerySectionContent = () => {
  return <>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">Precious Moments</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
         A few images that bear witness to our action and the hope we sow.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {["https://storage.googleapis.com/hostinger-horizons-assets-prod/bf54548d-0641-49d9-ba52-f3b1f1948b42/b3b64ccdb2301beb334d487de76412cb.jpg", "https://storage.googleapis.com/hostinger-horizons-assets-prod/bf54548d-0641-49d9-ba52-f3b1f1948b42/9a6a425e25fe8418a7eac3d456115c6d.jpg", "https://images.unsplash.com/photo-1517477049398-c020c540748a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w2MDM5NjZ8MHwxfHNlYXJjaHw1fHxhZnJpY2FuJTIwY2hpbGRyZW4lMjBzbWlsaW5nfGVufDB8fHx8MTcxNjI4NzM2NHww&ixlib=rb-4.0.3&q=80&w=1080", "https://images.unsplash.com/photo-1603205084252-0674e07b5856?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w2MDM5NjZ8MHwxfHNlYXJjaHwxMnx8Y2hhcml0eSUyMGFmcmljYXxlbnwwfHx8fDE3MTYyODc0MDJ8MA&ixlib=rb-4.0.3&q=80&w=1080"].map((src, index) => <motion.div key={index} className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300" initial={{
        opacity: 0,
        scale: 0.8
      }} whileInView={{
        opacity: 1,
        scale: 1
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.4,
        delay: index * 0.1
      }}>
            <img src={src} alt={`M4M Gallery ${index + 1}`} className="w-full object-cover transform hover:scale-105 transition-transform duration-300 aspect-gallery" />
          </motion.div>)}
      </div>
    </>;
};
const CallToActionSectionContent = () => {
  return <div className="text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Movement of Love</h2>
      <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
        Your support, big or small, can radically transform lives. Every donation is a building block for a better future.
      </p>
      <motion.div whileHover={{
      scale: 1.05
    }} whileTap={{
      scale: 0.95
    }}>
        <Button asChild size="lg" className="bg-white text-primary hover:bg-gray-100 shadow-xl px-10 py-4 text-lg font-semibold">
          <a href="https://paypal.com/donate/?hosted_button_id=ckp8nmmvct2q4" target="_blank" rel="noopener noreferrer">
            <HandHeart className="mr-3 h-6 w-6" /> I Donate Now
          </a>
        </Button>
      </motion.div>
    </div>;
};
const HomePage = () => {
  return <motion.div initial={{
    opacity: 0
  }} animate={{
    opacity: 1
  }} exit={{
    opacity: 0
  }} transition={{
    duration: 0.3
  }}>
      <Section id="hero" className="bg-gradient-to-br from-primary via-orange-500 to-red-600 text-white text-center">
        <HeroSectionContent />
      </Section>
      
      <Section id="impact-stories" className="bg-gray-100 dark:bg-gray-850">
        <ImpactStoriesSectionContent />
      </Section>

      <Section id="about-teaser" className="bg-white dark:bg-gray-900">
        <AboutUsTeaserSectionContent />
      </Section>

      <Section id="our-mission" className="bg-gray-50 dark:bg-gray-850">
        <OurMissionSectionContent />
      </Section>
      
      <Section id="gallery" className="bg-white dark:bg-gray-900">
        <GallerySectionContent />
      </Section>

      <Section id="cta" className="bg-gradient-to-r from-orange-500 to-red-600 text-white">
        <CallToActionSectionContent />
      </Section>
    </motion.div>;
};
export default HomePage;