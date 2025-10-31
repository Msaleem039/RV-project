import React, { useState } from 'react';
import Modal from './Modal';

interface CancelAppointmentModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (reason: string, sendApology: boolean) => void;
  loading: boolean;
  client: string;
  date: string;
  time: string;
  slotId: string;
}

const CancelAppointmentModal: React.FC<CancelAppointmentModalProps> = ({
  open,
  onClose,
  onSubmit,
  loading,
  client,
  date,
  time,
  slotId,
}) => {
  const [reason, setReason] = useState('');
  const [sendApology, setSendApology] = useState(true);

  const handleSubmit = () => {
    if (!reason.trim()) return;
    onSubmit(reason, sendApology);
  };

  return (
    <Modal open={open} onClose={onClose} size="sm">
      <div className="w-full ">
        <div className="text-primary-500 font-semibold text-sm mb-10  ">
          Appointment Cancelled
        </div>
        <div className="grid grid-cols-2 gap-y-4   mb-4">
          <div className="font-medium text-xs text-black/50">Client</div>
          <div className="text-right font-semibold text-gray-300 text-sm ">{client}</div>
          <div className="font-medium text-xs text-black/50">Date</div>
          <div className="text-right font-semibold text-gray-300 text-sm ">{date}</div>
          <div className="font-medium text-xs text-black/50">Time</div>
          <div className="text-right font-semibold text-gray-300 text-sm ">{time}</div>
          <div className="font-medium text-xs text-black/50">Slot ID</div>
          <div className="text-right font-semibold text-gray-300 text-sm ">{slotId}</div>
        </div>
        <div className="mb-2 text-xs font-medium text-gray-300">Reason</div>
        <textarea
          className="w-full border border-gray-400 rounded-lg px-3 py-2 text-sm text-gray-300 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#F0A837] resize-none mb-3"
          rows={4}
          placeholder="Type Here..."
          value={reason}
          onChange={e => setReason(e.target.value)}
        />
         
        <button
          className="w-full bg-primary-500 hover:bg-primary-500/80 text-white font-semibold rounded-lg py-2 text-sm transition disabled:opacity-60"
          onClick={handleSubmit}
          disabled={loading || !reason.trim()}
        >
          {loading ? 'Sending...' : 'Send Notification'}
        </button>
      </div>
    </Modal>
  );
};

export default CancelAppointmentModal; 