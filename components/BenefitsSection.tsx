import ClockIcon from '@/assets/custom-icons/ClockIcon';
import choose from '../assets/images/choose.png';
import Badge from './core/Badge';
import Heading from './core/Heading';
import SubTitle from './core/SubTitle';
import LightningIcon from '@/assets/custom-icons/LightningIcon';
import MaxSaleIcon from '@/assets/custom-icons/MaxSaleIcon';
import ExportVirtualicon from '@/assets/custom-icons/ExportVirtualicon';
export default function BenefitsSection() {
  const benefits = [
    {
      icon: <LightningIcon />,
      title: 'Lightning Fast Process',
      description: 'AI handles initial qualification & scheduling in minutes, not days'
    },
    {
      icon: <ClockIcon />,
      title: '24/7 Availability',
      description: 'Our AI chatbot and VAs work around the clock to serve your needs'
    },
    {
      icon: <MaxSaleIcon />,
      title: 'Maximum Sale Price',
      description: 'Real-time market data ensures competitive pricing for your RV'
    },
    {
      icon: <ExportVirtualicon />,
      title: 'Expert Virtual Assistants',
      description: 'Trained VAs handle complex questions and guide you through the process'
    }
  ];

  return (
    <section id="benefits" className="py-14  bg-dark-300 text-white relative overflow-hidden">
      <div className="relative z-10  container mx-auto   ">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="animate-slide-in">
            <Badge theme="dark">
                WHY CHOOSE US
            </Badge>
            
            <Heading theme="dark">
              The Future of RV Selling
            </Heading>
            
            <SubTitle theme="dark" className='!mb-20'>
            Experience cutting-edge AI technology that maximizes your sale price while minimizing your effort. Our automated process is faster, smarter, and more efficient than traditional methods.
            </SubTitle>
            
            {/* Benefits Grid */}
            <div className="grid sm:grid-cols-2 gap-y-10 gap-x-1  ">
              {benefits.map((benefit, index) => (
                <div key={index}  >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 md:w-12 md:h-12   rounded-lg flex items-center justify-center  ">
                        {benefit.icon}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-base font-medium text-white mb-2  ">
                        {benefit.title}
                      </h3>
                      <p className="text-white/60  text-sm  ">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right - RV Image */}
          <div className="animate-fade-in">
            <div className="relative">
              <img
                src={choose.src}
                alt="Modern RV"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/40 to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}