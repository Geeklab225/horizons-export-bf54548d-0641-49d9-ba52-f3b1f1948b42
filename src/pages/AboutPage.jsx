import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabaseClient';
import { Users, Award, HeartHandshake, Eye } from 'lucide-react';

const AboutPage = () => {
  const [pageContent, setPageContent] = useState({ title: "About Us", content: null });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('site_content')
        .select('title, content')
        .eq('slug', 'about-us') // Changed slug to 'about-us'
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116: "relation does not contain any rows"
        console.error("Error fetching about page content:", error);
        setPageContent(prev => ({ ...prev, content: { blocks: [{ key:'fallback', text: "The content for this page is being prepared. Check back soon!", type: 'unstyled'}]}}));
      } else if (data) {
        setPageContent({ title: data.title, content: typeof data.content === 'string' ? JSON.parse(data.content) : data.content });
      } else {
         setPageContent(prev => ({ ...prev, content: { blocks: [{ key:'fallback', text: "Content not found for 'about-us'. Please create this page in the admin panel.", type: 'unstyled'}]}}));
      }
      setIsLoading(false);
    };
    fetchContent();
  }, []);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="space-y-4">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4 animate-pulse"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full animate-pulse"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6 animate-pulse"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full animate-pulse"></div>
        </div>
      );
    }
    if (!pageContent.content || !pageContent.content.blocks) {
      return <p>Content is not available or is incorrectly formatted.</p>;
    }
    return pageContent.content.blocks.map(block => {
      // This is a very basic renderer. For rich text, you'd need a more robust solution.
      switch (block.type) {
        case 'header-one':
          return <h1 key={block.key} className="text-3xl font-bold my-4">{block.text}</h1>;
        case 'header-two':
          return <h2 key={block.key} className="text-2xl font-semibold my-3">{block.text}</h2>;
        case 'unstyled':
        default:
          return <p key={block.key} className="mb-4 text-lg leading-relaxed">{block.text}</p>;
      }
    });
  };
  
  const stats = [
    { icon: Users, value: "500+", label: "Children helped daily" },
    { icon: Award, value: "10+", label: "Years of experience" },
    { icon: HeartHandshake, value: "1000+", label: "Committed donors" },
    { icon: Eye, value: "Clear Vision", label: "For a better future" },
  ];

  return (
    <div className="bg-gradient-to-b from-primary/5 via-orange-500/5 to-red-600/5 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 tracking-tight">
            {isLoading ? "Loading..." : pageContent.title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover our story, our values, and the passionate team behind Millions for Missions.
          </p>
        </motion.section>

        <motion.section
          className="mb-16 grid md:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="prose dark:prose-invert lg:prose-xl max-w-none text-gray-700 dark:text-gray-200">
            {renderContent()}
          </div>
          <div>
            <img 
              className="rounded-xl shadow-2xl w-full h-auto object-cover aspect-video"
              alt="Millions for Missions team working together"
             src="https://images.unsplash.com/photo-1603201667141-5a2d4c673378" />
          </div>
        </motion.section>

        <motion.section 
          className="mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-10">Our Core Values</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {["Transparency", "Compassion", "Sustainable Impact", "Collaboration"].map((value, index) => (
              <motion.div 
                key={value}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              >
                <h3 className="text-xl font-semibold text-primary mb-2">{value}</h3>
                <p className="text-gray-600 dark:text-gray-400">A brief description of the value {value.toLowerCase()}, explaining its importance to our mission.</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
        
        <motion.section
          className="py-12 bg-primary/10 dark:bg-gray-800/50 rounded-xl"
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true, amount: 0.3 }}
           transition={{ staggerChildren: 0.2, duration: 0.5 }}
        >
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-10">Our Impact in Numbers</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="p-4"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                >
                  <stat.icon className="w-12 h-12 text-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold text-gray-800 dark:text-white">{stat.value}</div>
                  <p className="text-gray-600 dark:text-gray-400">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">Meet Our Team (Example)</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10">
            A dedicated team working tirelessly to bring about positive change.
            (This section will be filled with real team members later)
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Christiane D.", role: "Founder & Director", imgName: "Portrait of Christiane D."},
              { name: "John Doe", role: "Operations Manager", imgName: "Portrait of John Doe"},
              { name: "Amina Diallo", role: "Project Coordinator", imgName: "Portrait of Amina Diallo"},
            ].map((member, index) => (
              <motion.div 
                key={member.name} 
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              >
                <img 
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  alt={member.name}
                 src="https://images.unsplash.com/photo-1694388001616-1176f534d72f" />
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white">{member.name}</h3>
                <p className="text-primary">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default AboutPage;