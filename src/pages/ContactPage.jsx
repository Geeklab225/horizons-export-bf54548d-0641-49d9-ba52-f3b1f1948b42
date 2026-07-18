import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const ContactPage = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [pageContent, setPageContent] = useState({ title: "Contact Us", content: null, contactDetails: null });
  const [isLoadingContent, setIsLoadingContent] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      setIsLoadingContent(true);
      const { data, error } = await supabase
        .from('site_content')
        .select('title, content')
        .eq('slug', 'contact')
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error("Error fetching contact page content:", error);
      } else if (data) {
        const parsedContent = typeof data.content === 'string' ? JSON.parse(data.content) : data.content;
        setPageContent({ 
          title: data.title, 
          content: parsedContent?.blocks ? parsedContent : { blocks: [{ key:'intro', text: "Feel free to reach out for any questions or collaborations.", type: 'unstyled'}]},
          contactDetails: {
            email: parsedContent?.email || "contact@m4mafrica.org",
            phone: parsedContent?.phone || "+123 456 7890",
            address: parsedContent?.address || "123 Hope Street, City, Country"
          }
        });
      } else {
         setPageContent(prev => ({ ...prev, 
            content: { blocks: [{ key:'intro', text: "Feel free to reach out for any questions or collaborations.", type: 'unstyled'}]},
            contactDetails: {
                email: "contact@m4mafrica.org",
                phone: "+123 456 7890",
                address: "123 Hope Street, City, Country"
            }
        }));
      }
      setIsLoadingContent(false);
    };
    fetchContent();
  }, []);


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log("Form data submitted:", formData);
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We will get back to you soon.",
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };
  
  const renderIntroContent = () => {
    if (isLoadingContent) return <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full animate-pulse mb-8"></div>;
    if (!pageContent.content || !pageContent.content.blocks) return <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12">Feel free to reach out.</p>;
    
    return pageContent.content.blocks.map(block => (
      <p key={block.key} className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12">{block.text}</p>
    ));
  };


  return (
    <div className="py-12 md:py-20 bg-gradient-to-br from-primary/10 via-purple-500/5 to-pink-500/10 dark:from-gray-900 dark:via-gray-850 dark:to-gray-900">
      <div className="container mx-auto px-4">
        <motion.section
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Mail className="h-20 w-20 text-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4 tracking-tight">
            {isLoadingContent ? "Loading..." : pageContent.title}
          </h1>
          {renderIntroContent()}
        </motion.section>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-white dark:bg-gray-800 p-8 md:p-10 rounded-xl shadow-2xl"
          >
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-gray-700 dark:text-gray-300">Full Name</Label>
                <Input type="text" name="name" id="name" value={formData.name} onChange={handleInputChange} required className="mt-1"/>
              </div>
              <div>
                <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">Email Address</Label>
                <Input type="email" name="email" id="email" value={formData.email} onChange={handleInputChange} required className="mt-1"/>
              </div>
              <div>
                <Label htmlFor="subject" className="text-gray-700 dark:text-gray-300">Subject</Label>
                <Input type="text" name="subject" id="subject" value={formData.subject} onChange={handleInputChange} required className="mt-1"/>
              </div>
              <div>
                <Label htmlFor="message" className="text-gray-700 dark:text-gray-300">Your Message</Label>
                <Textarea name="message" id="message" value={formData.message} onChange={handleInputChange} rows={5} required className="mt-1"/>
              </div>
              <Button type="submit" className="w-full text-lg py-3" size="lg" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  <>
                    <Send size={20} className="mr-2" /> Send Message
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-xl">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Our Contact Details</h3>
              {isLoadingContent ? <p>Loading contact details...</p> : pageContent.contactDetails && (
                <ul className="space-y-3 text-gray-600 dark:text-gray-300">
                  <li className="flex items-center">
                    <Mail size={20} className="mr-3 text-primary" />
                    <a href={`mailto:${pageContent.contactDetails.email}`} className="hover:text-primary">{pageContent.contactDetails.email}</a>
                  </li>
                  <li className="flex items-center">
                    <Phone size={20} className="mr-3 text-primary" />
                    <span>{pageContent.contactDetails.phone}</span>
                  </li>
                  <li className="flex items-start">
                    <MapPin size={20} className="mr-3 text-primary mt-1" />
                    <span>{pageContent.contactDetails.address}</span>
                  </li>
                </ul>
              )}
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-xl">
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Opening Hours</h3>
              <p className="text-gray-600 dark:text-gray-300">Monday - Friday: 9:00 AM - 5:00 PM</p>
              <p className="text-gray-600 dark:text-gray-300">Saturday - Sunday: Closed</p>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-xl">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Access Map</h3>
                <div className="aspect-video bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                    <img  className="w-full h-full object-cover" alt="Map showing office location" src="https://images.unsplash.com/photo-1561653978-a526ddcfda79" />
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;