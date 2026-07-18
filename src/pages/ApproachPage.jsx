import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabaseClient';
import { Puzzle, Users, MapPin, TrendingUp, CheckCircle } from 'lucide-react';

const ApproachPage = () => {
  const [pageContent, setPageContent] = useState({ title: "Our Approach", content: null });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('site_content')
        .select('title, content')
        .eq('slug', 'our-approach')
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error("Error fetching approach page content:", error);
        setPageContent(prev => ({ ...prev, content: { blocks: [{ key:'fallback', text: "The content for this page is being prepared.", type: 'unstyled'}]}}));
      } else if (data) {
        setPageContent({ title: data.title, content: typeof data.content === 'string' ? JSON.parse(data.content) : data.content });
      } else {
        setPageContent(prev => ({ ...prev, content: { blocks: [{ key:'fallback', text: "Content not found for 'our-approach'.", type: 'unstyled'}]}}));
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

  const approachSteps = [
    { 
      title: "Needs Identification", 
      description: "We work closely with local communities to identify the most urgent and critical needs.", 
      icon: MapPin 
    },
    { 
      title: "Strategic Planning", 
      description: "Developing targeted and measurable action plans to maximize the impact of each intervention.", 
      icon: Puzzle 
    },
    { 
      title: "Local Partnerships", 
      description: "Collaborating with local organizations and leaders to ensure the relevance and sustainability of our projects.", 
      icon: Users 
    },
    { 
      title: "Effective Implementation", 
      description: "Deploying resources and programs efficiently to achieve our goals.", 
      icon: CheckCircle
    },
    { 
      title: "Monitoring and Evaluation", description: "Continuously measuring our results to learn, adapt, and improve our interventions.", 
      icon: TrendingUp 
    },
  ];

  return (
    <div className="bg-gradient-to-b from-primary/5 via-sky-500/5 to-teal-500/5 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <motion.section
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Puzzle className="h-20 w-20 text-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 tracking-tight">
             {isLoading ? "Loading..." : pageContent.title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our method is designed for maximum, sustainable, and community-centered impact.
          </p>
        </motion.section>

        <motion.section 
          className="mb-16 prose dark:prose-invert lg:prose-xl max-w-4xl mx-auto text-gray-700 dark:text-gray-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {renderContent()}
        </motion.section>

        <motion.section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-12">How We Operate</h2>
          <div className="relative">
            {/* Desktop Timeline Line */}
            <div className="hidden md:block absolute top-8 left-1/2 w-1 bg-primary/30 h-[calc(100%-4rem)] -translate-x-1/2"></div>
            
            {approachSteps.map((step, index) => (
              <motion.div
                key={step.title}
                className="mb-10 md:mb-0"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className={`md:flex items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="md:w-5/12">
                    <div className={`bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl mb-4 md:mb-0 ${index % 2 === 0 ? 'md:ml-auto md:mr-8' : 'md:mr-auto md:ml-8'}`}>
                      <div className="flex items-center mb-3">
                        <step.icon className={`h-8 w-8 ${index % 2 === 0 ? 'md:ml-auto' : ''} text-primary mr-3 md:mr-0 md:ml-3 order-first ${index % 2 === 0 ? 'md:order-last' : '' }`} />
                        <h3 className={`text-xl font-semibold ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} text-primary`}>{step.title}</h3>
                      </div>
                      <p className={`text-gray-600 dark:text-gray-400 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>{step.description}</p>
                    </div>
                  </div>
                  {/* Timeline Dot for Desktop */}
                  <div className="hidden md:flex md:w-2/12 justify-center">
                    <div className="w-6 h-6 bg-primary rounded-full border-4 border-white dark:border-gray-800 shadow-md z-10"></div>
                  </div>
                  {/* Spacer for Desktop */}
                  <div className="hidden md:block md:w-5/12"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section 
          className="text-center py-12 bg-gray-100 dark:bg-gray-800 rounded-xl"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">Our Commitment to Transparency</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-6">
            We believe in total accountability. Every donation is tracked and its impact is clearly communicated.
          </p>
          <div className="flex justify-center space-x-4">
            <img  alt="Transparency certification logo 1" className="h-16 w-auto" src="https://images.unsplash.com/photo-1619366651017-e59f3d229ebc" />
            <img  alt="Transparency certification logo 2" className="h-16 w-auto" src="https://images.unsplash.com/photo-1633233032179-a35eea44e08a" />
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default ApproachPage;