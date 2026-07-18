import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import { CreditCard, Truck, ShieldCheck } from 'lucide-react';

const CheckoutPage = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [shippingInfo, setShippingInfo] = useState({
    firstName: user?.name?.split(' ')[0] || '',
    lastName: user?.name?.split(' ').slice(1).join(' ') || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    city: user?.city || '',
    postalCode: user?.postalCode || '',
    country: user?.country || 'France',
    saveInfo: true
  });
  
  const [paymentInfo, setPaymentInfo] = useState({
    cardName: '',
    cardNumber: '',
    expMonth: '',
    expYear: '',
    cvv: '',
    saveCard: false
  });
  
  if (cartItems.length === 0 && !isProcessing) {
    navigate('/cart');
    return null;
  }
  
  const handleShippingChange = (e) => {
    const { name, value, type, checked } = e.target;
    setShippingInfo(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };
  
  const handlePaymentChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPaymentInfo(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };
  
  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(2);
    window.scrollTo(0, 0);
  };
  
  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setStep(3);
    window.scrollTo(0, 0);
  };
  
  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    setTimeout(() => {
      clearCart();
      toast({
        title: 'Order confirmed!',
        description: 'Your order has been processed successfully.',
      });
      navigate('/account?tab=orders'); 
      setIsProcessing(false);
    }, 2000);
  };
  
  const subtotal = getCartTotal();
  const shipping = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.2; 
  const total = subtotal + shipping + tax;

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold mb-8 text-center"
      >
        Finalize my order
      </motion.h1>
      
      <div className="mb-8">
        <div className="flex items-center justify-between max-w-3xl mx-auto">
          {['Shipping', 'Payment', 'Confirmation'].map((label, index) => (
            <React.Fragment key={label}>
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  step > index ? 'bg-primary text-white' : 
                  step === index + 1 ? 'bg-primary text-white ring-2 ring-primary/50' : 
                  'bg-gray-200 text-gray-500 dark:bg-gray-700'
                }`}>
                  {index + 1}
                </div>
                <span className={`mt-2 text-sm transition-all duration-300 ${step >= index + 1 ? 'text-primary font-semibold' : 'text-gray-500'}`}>{label}</span>
              </div>
              {index < 2 && (
                <div className={`flex-grow h-1 mx-2 transition-all duration-300 ${
                  step > index + 1 ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700'
                }`}></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 sm:p-8"
            >
              <div className="flex items-center mb-6">
                <Truck className="h-6 w-6 text-primary mr-3" />
                <h2 className="text-xl font-semibold">Shipping Information</h2>
              </div>
              
              <form onSubmit={handleShippingSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" name="firstName" value={shippingInfo.firstName} onChange={handleShippingChange} required />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" name="lastName" value={shippingInfo.lastName} onChange={handleShippingChange} required />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" name="email" type="email" value={shippingInfo.email} onChange={handleShippingChange} required />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" name="phone" value={shippingInfo.phone} onChange={handleShippingChange} required />
                  </div>
                  <div className="md:col-span-2">
                    <Label htmlFor="address">Address</Label>
                    <Input id="address" name="address" value={shippingInfo.address} onChange={handleShippingChange} required />
                  </div>
                  <div>
                    <Label htmlFor="city">City</Label>
                    <Input id="city" name="city" value={shippingInfo.city} onChange={handleShippingChange} required />
                  </div>
                  <div>
                    <Label htmlFor="postalCode">Postal Code</Label>
                    <Input id="postalCode" name="postalCode" value={shippingInfo.postalCode} onChange={handleShippingChange} required />
                  </div>
                  <div>
                    <Label htmlFor="country">Country</Label>
                    <select id="country" name="country" value={shippingInfo.country} onChange={handleShippingChange} className="w-full h-10 px-3 rounded-md border border-input bg-background" required>
                      <option value="France">France</option>
                      <option value="Belgium">Belgium</option>
                      <option value="Switzerland">Switzerland</option>
                      <option value="Canada">Canada</option>
                      <option value="USA">USA</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-start mb-6">
                  <Checkbox id="saveInfo" name="saveInfo" checked={shippingInfo.saveInfo} onCheckedChange={(checked) => setShippingInfo(prev => ({ ...prev, saveInfo: Boolean(checked) }))} />
                  <Label htmlFor="saveInfo" className="ml-2 text-sm cursor-pointer">Save this information for next time</Label>
                </div>
                <div className="flex justify-end">
                  <Button type="submit">Continue to payment</Button>
                </div>
              </form>
            </motion.div>
          )}
          
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 sm:p-8"
            >
              <div className="flex items-center mb-6">
                <CreditCard className="h-6 w-6 text-primary mr-3" />
                <h2 className="text-xl font-semibold">Payment Information</h2>
              </div>
              <form onSubmit={handlePaymentSubmit}>
                <div className="space-y-6 mb-6">
                  <div>
                    <Label htmlFor="cardName">Name on card</Label>
                    <Input id="cardName" name="cardName" value={paymentInfo.cardName} onChange={handlePaymentChange} required />
                  </div>
                  <div>
                    <Label htmlFor="cardNumber">Card number</Label>
                    <Input id="cardNumber" name="cardNumber" placeholder="1234 5678 9012 3456" value={paymentInfo.cardNumber} onChange={handlePaymentChange} required />
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="expMonth">Expiration month</Label>
                      <select id="expMonth" name="expMonth" value={paymentInfo.expMonth} onChange={handlePaymentChange} className="w-full h-10 px-3 rounded-md border border-input bg-background" required>
                        <option value="">MM</option>
                        {Array.from({ length: 12 }, (_, i) => (i + 1).toString().padStart(2, '0')).map(month => <option key={month} value={month}>{month}</option>)}
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="expYear">Expiration year</Label>
                      <select id="expYear" name="expYear" value={paymentInfo.expYear} onChange={handlePaymentChange} className="w-full h-10 px-3 rounded-md border border-input bg-background" required>
                        <option value="">YYYY</option>
                        {Array.from({ length: 10 }, (_, i) => new Date().getFullYear() + i).map(year => <option key={year} value={year}>{year}</option>)}
                      </select>
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input id="cvv" name="cvv" placeholder="123" value={paymentInfo.cvv} onChange={handlePaymentChange} required />
                    </div>
                  </div>
                </div>
                <div className="flex items-start mb-6">
                  <Checkbox id="saveCard" name="saveCard" checked={paymentInfo.saveCard} onCheckedChange={(checked) => setPaymentInfo(prev => ({ ...prev, saveCard: Boolean(checked) }))} />
                  <Label htmlFor="saveCard" className="ml-2 text-sm cursor-pointer">Save this card for future purchases</Label>
                </div>
                <div className="flex items-center justify-between">
                  <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                  <Button type="submit">Review order</Button>
                </div>
              </form>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 sm:p-8"
            >
              <div className="flex items-center mb-6">
                <ShieldCheck className="h-6 w-6 text-primary mr-3" />
                <h2 className="text-xl font-semibold">Order Confirmation</h2>
              </div>
              <div className="space-y-4 mb-6">
                <div>
                  <h3 className="font-medium">Shipping address:</h3>
                  <p>{shippingInfo.firstName} {shippingInfo.lastName}</p>
                  <p>{shippingInfo.address}</p>
                  <p>{shippingInfo.postalCode} {shippingInfo.city}, {shippingInfo.country}</p>
                  <p>Email: {shippingInfo.email} | Phone: {shippingInfo.phone}</p>
                </div>
                <div>
                  <h3 className="font-medium">Payment method:</h3>
                  <p>Card ending in **** {paymentInfo.cardNumber.slice(-4)}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                <Button onClick={handlePlaceOrder} disabled={isProcessing}>
                  {isProcessing ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Processing...
                    </span>
                  ) : 'Confirm and Pay'}
                </Button>
              </div>
            </motion.div>
          )}
        </div>
        
        {/* Order Summary */}
        <div className="lg:col-span-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 sticky top-24"
          >
            <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
            <div className="space-y-3 mb-6">
              {cartItems.map(item => (
                <div key={`${item.id}-${item.variant || 'default'}`} className="flex justify-between items-start">
                  <div className="flex-grow mr-2">
                    <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Quantity: {item.quantity}</p>
                  </div>
                  <p className="text-sm">{(item.price * item.quantity).toFixed(2)} €</p>
                </div>
              ))}
            </div>
            
            <div className="space-y-2 border-t pt-4">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                <span>{subtotal.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                {shipping === 0 ? <span className="text-green-500">Free</span> : <span>{shipping.toFixed(2)} €</span>}
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">VAT (20%)</span>
                <span>{tax.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t mt-2">
                <span>Total</span>
                <span className="text-primary">{total.toFixed(2)} €</span>
              </div>
            </div>
            {step < 3 && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-6">
                You will be able to review your order before paying in the final step.
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;