import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabaseClient';
import { Target, Heart, Users, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const MissionPage = () => {
  const [pageContent, setPageContent] = useState({ title: "Our Mission", content: null });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('site_content')
        .select('title, content')
        .eq('slug', 'our-mission')
        .single();
      
      if (error && error.code !== 'PGRST116') {
        console.error("Error fetching mission page content:", error);
        setPageContent(prev => ({ ...prev, content: { blocks: [{ key:'fallback', text: "The content for this page is being prepared.", type: 'unstyled'}]}}));
      } else if (data) {
        setPageContent({ title: data.title, content: typeof data.content === 'string' ? JSON.parse(data.content) : data.content });
      } else {
         setPageContent(prev => ({ ...prev, content: { blocks: [{ key:'fallback', text: "Content not found for 'our-mission'.", type: 'unstyled'}]}}));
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
        </div>
      );
    }
    if (!pageContent.content || !pageContent.content.blocks) {
      return <p>Content is not available or is incorrectly formatted.</p>;
    }
    return pageContent.content.blocks.map(block => {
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

  const missionPillars = [
    { title: "Essential Medical Care", description: "Providing vital access to care for children in need.", icon: Heart },
    { title: "Education & Future", description: "Opening the doors of education to break the cycle of poverty.", icon: Lightbulb },
    { title: "Community Support", description: "Strengthening communities for a sustainable and autonomous impact.", icon: Users },
  ];

  return (
    <div className="bg-gradient-to-b from-primary/5 via-green-500/5 to-yellow-500/5 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <motion.section
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Target className="h-20 w-20 text-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 tracking-tight">
            {isLoading ? "Loading..." : pageContent.title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our commitment is to transform lives and bring hope where it is most needed.
          </p>
        </motion.section>

        <motion.section 
          className="mb-16 bg-white dark:bg-gray-800 p-8 md:p-12 rounded-xl shadow-xl"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="prose dark:prose-invert lg:prose-xl max-w-none text-gray-700 dark:text-gray-200">
            {renderContent()}
          </div>
        </motion.section>

        <motion.section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-12">Our Pillars of Action</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {missionPillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow text-center"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
              >
                <pillar.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-primary mb-3">{pillar.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
        
        <motion.section 
          className="relative py-16 md:py-24 bg-gray-800 text-white rounded-xl overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <div className="absolute inset-0">
            <img  
              className="w-full h-full object-cover opacity-20" 
              alt="Smiling African children playing"
             src="https://images.unsplash.com/photo-1556802906-9a15eac9a44f" />
          </div>
          <div className="relative container mx-auto px-4 text-center z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Make a Difference?</h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Every contribution, big or small, has a direct impact. Join us in our mission.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-lg px-8 py-3" asChild>
                <Link to="/donate">Donate Now</Link>
              </Button>
            </motion.div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default MissionPage;