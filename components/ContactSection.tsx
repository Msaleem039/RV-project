import { Phone, Mail, MapPin } from 'lucide-react';
import Badge from './core/Badge';
import Heading from './core/Heading';
import SubTitle from './core/SubTitle';
import Image from 'next/image';
import arrow3 from '../assets/images/arrow3.png';
import arrow4 from '../assets/images/arrow4.png';


export default function ContactSection() {
  const contactMethods = [
    {
      icon: Phone,
      title: 'Phone',
      description: 'Call us during business hours',
      contact: '(555) 123-4567',
      action: 'tel:+15417547583'
    },
    {
      icon: Mail,
      title: 'Email',
      description: 'Send us a message anytime',
      contact: 'consign@autoconsignpro.com',
      action: 'mailto:teamconsultation@rnav.com'
    },
    {
      icon: MapPin,
      title: 'Location',
      description: 'Visit our dealership',
      contact: '123 RV Boulevard, Dealership',
      action: '#'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-primary-900 text-white">
      <div className="container mx-auto ">
        <div className="text-center mb-16">
        <Badge theme="light">
          GET IN TOUCH
        </Badge>
           
          <Heading theme="light">
            Ready to Get Started?
          </Heading>
          <SubTitle theme="light">
            Our team is here to help you through every step of consignment process.
          </SubTitle>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0 relative">
          {contactMethods.map((method, index) => (
            <>
              <div key={index} className="text-center group animate-fade-in md:w-1/3 px-4" style={{ animationDelay: `${index * 0.1}s` }}>
                <a href={method.action} className="block">
                  <div className="bg-primary-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6  ">
                    <method.icon className="w-7 h-7 text-dark-50" />
                  </div>
                  <h3 className="text-xl font-medium mb-2   text-dark-50">
                    {method.title}
                  </h3>
                  <p className="text-dark-50 mb-4 text-sm">
                    {method.description}
                  </p>
                  <p className="text-primary-500 font-medium text-base">
                    {method.contact}
                  </p>
                </a>
              </div>
              {/* Arrow between cards, only on md+ screens and not after the last card */}
              {index < contactMethods.length - 1 && (
                <div className="hidden md:flex items-center justify-center" style={{ height: '100px' }}>
                  <Image src={ index === 0 ? arrow3 : arrow4} alt="arrow" width={80} height={32} className="mx-2" />
                </div>
              )}
            </>
          ))}
        </div>
      </div>
    </section>
  );
}