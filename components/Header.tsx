'use client';
import { Phone, Mail } from 'lucide-react';
import FacebookIcon from '@/assets/custom-icons/FacebookIcon';
import TwitterIcon from '@/assets/custom-icons/TwitterIcon';
import YoutubeIcon from '@/assets/custom-icons/YoutubeIcon';
import InstagramIcon from '@/assets/custom-icons/InstagramIcon';
 
import { toast } from 'sonner';
import { useTruckApplicationMutation } from '@/services/Api';
import { useState } from 'react';
import TruckIcon from '@/assets/custom-icons/TruckIcon';
import Modal from './core/Modal';
import TrackIcon from '@/assets/custom-icons/dashboard/TrackIcon';
import { useRouter } from 'next/navigation';

export default function Header() {
  
  const [showTrackModal, setShowTrackModal] = useState<any>(false);
  const [trackId, setTrackId] = useState<any>('');
  const [response, setResponse] =  useState<any>(null);
  const [truckApplication, { isLoading }] = useTruckApplicationMutation();
  const router = useRouter();
  console.log({truckApplication});
  
  const handleTrackNow = (e: React.FormEvent) => {
    e.preventDefault();
    truckApplication(trackId).unwrap().then((res) => {
      console.log(res);
      setResponse(res);
    }).catch((err) => {
      console.log(err);
      toast.error(err.data.message || 'Something went wrong');
    });
  }
  return (
    <>
    <header className=" text-white relative z-[9999999] hidden md:block">
      {/* Top Contact Bar */}
      <div className="border-b border-dark-800 bg-dark-50">
        <div className="container mx-auto !px-1 lg:!px-[1%]  ">
          <div className="flex items-center justify-between h-10 text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 " fill='#F0A837' stroke='#222222' />
                <span  >Call on : (+62) 134 567 891</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary-500" stroke='#222222'fill='#F0A837'/>
                <span  >kamperven@domain.com</span>
              </div>
              <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setShowTrackModal(true)}>
                <TrackIcon />
                <span className='underline'>Track your application</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <div className="flex space-x-2">
                <a href="#" className="w-8 h-8   rounded flex items-center justify-center transition-colors">
                  <FacebookIcon  />
                </a>
                <hr  className='bg-white text-white h-3 w-[1px] mt-3'/>
                <a href="#" className="w-8 h-8   rounded flex items-center justify-center transition-colors">
                  <TwitterIcon  />
                </a>
                <hr  className='bg-white text-white h-3 w-[1px] mt-3'/>

                <a href="#" className="w-8 h-8   rounded flex items-center justify-center transition-colors">
                  <YoutubeIcon  />
                </a>
                <hr  className='bg-white text-white h-3 w-[1px] mt-3'/>

                <a href="#" className="w-8 h-8   rounded flex items-center justify-center transition-colors">
                  <InstagramIcon  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

    
    </header>
    <Modal open={showTrackModal} onClose={() => {
      setShowTrackModal(false);
      setResponse(null);
      setTrackId('');
    }} size='sm' theme='dark'>
        <div className="   w-full  ">
            <div className="text-primary-500 font-semibold text-xl mb-6 flex items-center gap-2">
              <TruckIcon />
              {response ? 'Tracking Status' : 'Track Your Application'}
             
            </div>
            {response && (
              <div className="text-white mb-6 text-sm font-medium">
                <p>Your Status: {response?.data?.status || 'Pending'}</p>
                <p>Your Application Stage: {response?.data?.stage || 'N/A'}</p>
                {/* <p>Your Application Link: {response?.data?.link || 'N/A'}</p> */}
                <p className='text-white/50 my-2 text-sm'>
                  {response?.data?.status === 'pending'
                    ? 'Your application approval is pending. Still in the process of approval. Wait for response.'
                    : response?.data?.status === 'rejected'
                      ? 'Your application was rejected. Please contact support or check your email for more information.'
                      : response?.data?.adminMessage?.message}
                </p>
                {response?.data?.status === 'verified' && response?.data?.link && (
                  <button
                    className="bg-primary-500 text-white px-4 py-2 rounded mt-2"
                    onClick={() => {
                      setResponse(null);
                      setShowTrackModal(false);
                      router.push(response.data.link);
                    }}
                  >
                    OK
                  </button>
                )}
              </div>
            )}
            {!response && (

            <form onSubmit={handleTrackNow}>
              <label className="block text-white mb-2 text-sm font-medium">Enter Your Track ID</label>
              <input
                type="text"
                value={trackId}
                onChange={e => setTrackId(e.target.value)}
                placeholder="Enter ID"
                className="w-full rounded bg-transparent border border-dark-800 text-white px-4 py-2.5 mb-6 focus:outline-none focus:ring-2 focus:ring-primary-500 placeholder:text-white/50"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-primary-500 hover:bg-primary-500/80 text-white font-medium rounded px-8 py-2.5 text-sm"
                  disabled={isLoading}
                >
                  Track Now
                </button>
              </div>
            </form>
            )}
            
          </div>
        </Modal>
    </>
  );
}