import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { ContactFormData } from "@/types";

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Thank you for contacting us. We'll get back to you soon!",
      });
      setFormData({
        name: "",
        email: "",
        company: "",
        subject: "",
        message: "",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="contact-title">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get in touch with our team. We're here to help you transform your recruitment process.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200" data-testid="contact-form-section">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
            <form onSubmit={handleSubmit} data-testid="contact-form">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input
                    id="firstName"
                    type="text"
                    required
                    value={formData.name.split(' ')[0] || ''}
                    onChange={(e) => {
                      const lastName = formData.name.split(' ').slice(1).join(' ');
                      handleInputChange('name', lastName ? `${e.target.value} ${lastName}` : e.target.value);
                    }}
                    data-testid="input-first-name"
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    type="text"
                    value={formData.name.split(' ').slice(1).join(' ') || ''}
                    onChange={(e) => {
                      const firstName = formData.name.split(' ')[0] || '';
                      handleInputChange('name', `${firstName} ${e.target.value}`.trim());
                    }}
                    data-testid="input-last-name"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  data-testid="input-email"
                />
              </div>
              
              <div className="mb-6">
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  type="text"
                  value={formData.company || ''}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  data-testid="input-company"
                />
              </div>
              
              <div className="mb-6">
                <Label htmlFor="subject">Subject</Label>
                <Select value={formData.subject || ''} onValueChange={(value) => handleInputChange('subject', value)}>
                  <SelectTrigger data-testid="select-subject">
                    <SelectValue placeholder="Select a subject" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="demo">Request Demo</SelectItem>
                    <SelectItem value="pricing">Pricing Inquiry</SelectItem>
                    <SelectItem value="support">Technical Support</SelectItem>
                    <SelectItem value="partnership">Partnership</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="mb-8">
                <Label htmlFor="message">Message *</Label>
                <Textarea
                  id="message"
                  rows={6}
                  required
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder="Tell us about your requirements..."
                  data-testid="input-message"
                />
              </div>
              
              <Button
                type="submit"
                disabled={contactMutation.isPending}
                className="w-full bg-primary hover:bg-primary/90 text-white px-6 py-3"
                data-testid="submit-contact"
              >
                {contactMutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200" data-testid="contact-info">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in touch</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4" data-testid="contact-address">
                  <div className="text-primary text-xl mt-1">
                    <i className="fas fa-map-marker-alt" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Office Address</h3>
                    <p className="text-gray-600">
                      123 Innovation Drive<br />
                      San Francisco, CA 94107<br />
                      United States
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4" data-testid="contact-phone">
                  <div className="text-primary text-xl mt-1">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-600">+1 (555) 123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4" data-testid="contact-email">
                  <div className="text-primary text-xl mt-1">
                    <i className="fas fa-envelope" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">contact@moaqa.com</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4" data-testid="contact-hours">
                  <div className="text-primary text-xl mt-1">
                    <i className="fas fa-clock" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Business Hours</h3>
                    <p className="text-gray-600">
                      Monday - Friday: 9:00 AM - 6:00 PM PST<br />
                      Saturday: 10:00 AM - 4:00 PM PST<br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200" data-testid="social-media">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Follow us</h2>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="bg-blue-600 hover:bg-blue-700 text-white w-12 h-12 rounded-lg flex items-center justify-center transition-colors duration-300"
                  data-testid="social-linkedin"
                >
                  <i className="fab fa-linkedin-in text-xl" />
                </a>
                <a
                  href="#"
                  className="bg-blue-400 hover:bg-blue-500 text-white w-12 h-12 rounded-lg flex items-center justify-center transition-colors duration-300"
                  data-testid="social-twitter"
                >
                  <i className="fab fa-twitter text-xl" />
                </a>
                <a
                  href="#"
                  className="bg-gray-800 hover:bg-gray-900 text-white w-12 h-12 rounded-lg flex items-center justify-center transition-colors duration-300"
                  data-testid="social-github"
                >
                  <i className="fab fa-github text-xl" />
                </a>
                <a
                  href="#"
                  className="bg-pink-600 hover:bg-pink-700 text-white w-12 h-12 rounded-lg flex items-center justify-center transition-colors duration-300"
                  data-testid="social-instagram"
                >
                  <i className="fab fa-instagram text-xl" />
                </a>
              </div>
            </div>

            {/* Live Chat Widget Placeholder */}
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200" data-testid="live-chat">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Need immediate help?</h2>
              <p className="text-gray-600 mb-6">Start a live chat with our support team for instant assistance.</p>
              <Button
                onClick={() => {
                  toast({
                    title: "Coming Soon",
                    description: "Live chat feature will be available soon!",
                  });
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3"
                data-testid="start-live-chat"
              >
                <i className="fas fa-comments mr-2" />
                Start Live Chat
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
