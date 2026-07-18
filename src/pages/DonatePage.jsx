import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Heart, CreditCard, ShieldCheck } from 'lucide-react';

const DonatePage = () => {
    const paypalDonateUrl = "https://paypal.com/donate/?hosted_button_id=ckp8nmmvct2q4";

    const InfoCard = ({ icon, title, description }) => (
        <div className="flex flex-col items-center text-center p-6 bg-white dark:bg-gray-800/50 rounded-lg shadow-lg">
            <div className="p-4 bg-primary/10 rounded-full mb-4">{icon}</div>
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-gray-600 dark:text-gray-300">{description}</p>
        </div>
    );

    return (
        <div className="container mx-auto px-4 py-12 md:py-20">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center"
            >
                <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">
                    Make a Donation Today
                </h1>
                <p className="text-lg md:text-xl text-gray-700 dark:text-gray-200 max-w-3xl mx-auto mb-8">
                    Your generosity transforms lives. Every contribution, no matter the size, helps us provide shelter, education, and care to children who need it most.
                </p>
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Button asChild size="lg" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white shadow-xl px-12 py-8 text-xl font-bold">
                        <a href={paypalDonateUrl} target="_blank" rel="noopener noreferrer">
                            <Heart className="mr-3 h-6 w-6" /> Donate via PayPal
                        </a>
                    </Button>
                </motion.div>
                <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">You will be redirected to the secure PayPal website.</p>
            </motion.div>

            <motion.div 
                className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
            >
                <InfoCard 
                    icon={<CreditCard className="text-primary h-8 w-8" />}
                    title="Secure Transaction"
                    description="Your donations are securely processed via PayPal, a globally recognized payment platform."
                />
                <InfoCard 
                    icon={<Heart className="text-primary h-8 w-8" />}
                    title="Direct Impact"
                    description="100% of your donation is allocated directly to our programs for children, with no administrative fees."
                />
                <InfoCard 
                    icon={<ShieldCheck className="text-primary h-8 w-8" />}
                    title="Privacy Guaranteed"
                    description="We respect your privacy and are committed to protecting your personal information."
                />
            </motion.div>

             <motion.div 
                className="mt-20 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
             >
                <h2 className="text-3xl font-bold mb-4">Where does your money go?</h2>
                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 text-left">
                    <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                        <h4 className="font-semibold text-lg text-primary mb-2">Meals & Nutrition</h4>
                        <p>Over 500 children are fed every day. A single dollar is enough to feed a child for an entire day.</p>
                    </div>
                    <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                        <h4 className="font-semibold text-lg text-primary mb-2">Education & Schooling</h4>
                        <p>We fund school fees, uniforms, and school supplies to ensure access to education.</p>
                    </div>
                    <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                        <h4 className="font-semibold text-lg text-primary mb-2">Medical Care</h4>
                        <p>Your donation helps fund medical consultations, medications, and vital surgical operations.</p>
                    </div>
                     <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg">
                        <h4 className="font-semibold text-lg text-primary mb-2">Shelter & Support</h4>
                        <p>We offer a safe refuge and psychological support to orphaned and vulnerable children.</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default DonatePage;