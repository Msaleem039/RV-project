import React from 'react';
import ConversationList from '@/components/dashboard/ConversationList';
import ChatScreen from '@/components/dashboard/ChatScreen';
import QuickActions from '@/components/dashboard/QuickActions';
import EmailIcon from '@/assets/custom-icons/dashboard/EmailIcon';
import { CallActionIcon, ChatMailIcon } from '@/assets/icons/icons';
import MainHeader from '@/components/dashboard/MainHeader';

const CommunicationPage = () => {
  return (
    // <div className="w-full max-w-full mx-auto flex flex-col gap-6">
    <div className="flex flex-col ">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <MainHeader
          title="Communication Center"
        // buttonText="View All"
        // icon=''
        // onButtonClick={() => setModalOpen(true)}
        />
        <div className="flex gap-4">
          <button className="flex items-center gap-2 border border-primary-500 text-primary-500 bg-white rounded-lg px-4 py-3.5 font-semibold text-[0.75rem] transition">
            <span className="text-lg"><CallActionIcon /></span>
            Start Call
          </button>
          <button className="flex items-center gap-2 bg-primary-500 text-white font-semibold rounded-lg px-4 py-3.5 text-[0.75rem] shadow-sm transition">
            <ChatMailIcon />
            Send Email
          </button>
        </div>
      </div>
      {/* Main Content */}
      <div className="flex flex-col sm:flex-row h-[900px] min-h-[900px] max-h-[80vh]">
        <ConversationList />
        <div className="basis-[60%] h-full"><ChatScreen /></div>
        <QuickActions />
      </div>
    </div>
  );
};

export default CommunicationPage;
