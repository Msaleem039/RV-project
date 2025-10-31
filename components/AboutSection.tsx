'use client';
import { Check, CheckCircle2 } from 'lucide-react';
import foto1 from '../assets/images/about-1.png';
import foto2 from '../assets/images/about-2.png';
import foto3 from '../assets/images/about-3.png';
import BadgeIcon from '../assets/custom-icons/BadgeIcon';
import Badge from './core/Badge';
import Heading from './core/Heading';
import SubTitle from './core/SubTitle';
import CheckIcon from '@/assets/custom-icons/CheckIcon';
import Carousel from 'react-multi-carousel';
import { useRouter } from 'next/navigation';

export default function AboutSection() {
  const features = [
    "Maximize your RV's sale price through data-driven pricing",
    'Eliminate waiting times with instant AI responses',
    'Provide 24/7 support through advanced automation',
    'Ensure complete security and transparency throughout',
  ];

  const router = useRouter();
  const handleMoreAboutUs = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      if (window.location.pathname === '/' && document.querySelector('#how-it-works')) {
        document.querySelector('#how-it-works')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        router.push('/#how-it-works');
      }
    }
  };

  return (
    <section
    id="about-us"

     className="py-20 bg-white">
      <div className="container mx-auto ">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Images */}
          <div className="relative mx-auto w-full mt-14">
            <div className='  relative'>

              <div className="relative mb-4 ">
                <img
                  src={foto2.src}
                  alt="RV in Nature"
                  className="w-full  rounded-lg shadow-lg"
                />

                <div className="absolute -top-[4.5rem]  left-10 bg-primary-500 text-white p-4 rounded-md shadow-lg transform  z-[9999]">
                  <div className=" flex items-center gap-6">
                    <div className="flex items-center justify-center mb-1">
                      <BadgeIcon />
                    </div>
                    <div>

                      <div className="text-4xl font-bold">10+</div>
                      <div className="text-sm font-medium">Years of Experiences</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <img
                    src={foto1.src}
                    alt="RV Interior"
                    className="w-full    rounded-lg shadow-lg"
                  />
                </div>
                <div className="relative">
                  <img
                    src={foto3.src}
                    alt="RV by Lake"
                    className="w-full  rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </div>
            {/* <Carousel
              additionalTransfrom={0}
              arrows={false}
              autoPlay={true}
              autoPlaySpeed={3000}
              centerMode={false}
              className="md:max-w-full h-auto max-w-[350px] w-full min-w-[200px]"
              containerClass="carousel-container w-full pt-10"
              dotListClass="bg-white"
              draggable
              focusOnSelect={false}
              infinite
           
              keyBoardControl
              minimumTouchDrag={80}
              renderButtonGroupOutside={false}
              
              responsive={{
                superLargeDesktop: {
                  breakpoint: { max: 4000, min: 1024 },
                  items: 1
                },
                desktop: {
                  breakpoint: { max: 1024, min: 768 },
                  items: 1
                },
                tablet: {
                  breakpoint: { max: 768, min: 464 },
                  items: 1
                },
                mobile: {
                  breakpoint: { max: 464, min: 10 },
                  items: 1
                }
              }}
              showDots={true}
              sliderClass=""
              slidesToSlide={1}
              swipeable
            >
              {new Array(3).fill('').map(() => {
                return (
                  <div className='  relative'>

                    <div className="relative mb-4 ">
                      <img
                        src={foto2.src}
                        alt="RV in Nature"
                        className="w-full  rounded-lg shadow-lg"
                      />

                      <div className="absolute -top-10  left-10 bg-primary-500 text-white p-4 rounded-xl shadow-lg transform  z-[9999]">
                        <div className=" flex items-center gap-6">
                          <div className="flex items-center justify-center mb-1">
                            <BadgeIcon />
                          </div>
                          <div>

                            <div className="text-4xl font-bold">10+</div>
                            <div className="text-sm font-medium">Years of Experience</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="relative">
                        <img
                          src={foto1.src}
                          alt="RV Interior"
                          className="w-full    rounded-lg shadow-lg"
                        />
                      </div>
                      <div className="relative">
                        <img
                          src={foto3.src}
                          alt="RV by Lake"
                          className="w-full  rounded-lg shadow-lg"
                        />
                      </div>
                    </div>
                  </div>
                )
              })}






            </Carousel> */}
          </div>

          <div className="animate-fade-in mb-14">
            <div className='pb-7'>
            <Badge theme="light">
              ABOUT RV VAN
            </Badge>
            </div>


         <div className='mb-10'>
         <Heading theme="light">
              Revolutionizing RV Sales
              {/* <br /> */}
              {/* <span >with AI</span> */}
            </Heading>
         </div>

            <SubTitle theme="light">
              We're not just another RV dealership. We're technology pioneers who saw an
              industry stuck in the past and decided to build the future. Our mission is simple:
              use cutting-edge AI to make RV selling effortless, profitable, and stress-free.
            </SubTitle>

            <div className="space-y-4 mb-12">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckIcon />
                  <span className="text-dark-80 text-sm">{feature}</span>
                </div>
              ))}
            </div>

            {/* <button className="text-base bg-primary-500 hover:bg-primary-500/80 text-white px-8 py-3 md:py-6 rounded-lg font-semibold transition-all duration-300 transform "
              onClick={handleMoreAboutUs}
            >
              More About Us
            </button> */}
          </div>
        </div>
      </div>
    </section>
  );
}