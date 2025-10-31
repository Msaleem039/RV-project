import React from 'react'
import Modal from './Modal';
import { Loader2 } from 'lucide-react';

const DeleteAlertModal = ({deleteModalOpen, setDeleteModalOpen, handleDeleteLead,  loading, title = 'Confirm Delete', description = 'Are you sure you want to delete this lead? This action cannot be undone.', buttonText= 'Delete', theme = 'light'}: {deleteModalOpen: boolean, setDeleteModalOpen: (open: boolean) => void, handleDeleteLead: () => void, loading: boolean, title?: string, description?: string, buttonText?:string, theme?: 'light' | 'dark'}) => {
  return (
    <Modal open={deleteModalOpen} onClose={() => setDeleteModalOpen(false)} size="xs" theme={theme}>
    <div className="w-full">
      <div className="text-primary-500 font-semibold text-lg mb-2 text-center">
        {title}
      </div>
      <div className="text-gray-200/70 mb-4 text-xs text-center">
        {description}
      </div>
      <div className="flex gap-3 justify-center mt-6">
        <button
          type="button"
          className={`border ${theme === 'light' ? 'border-primary-500 text-primary-500 bg-white' : 'border-white text-white bg-transparent'} rounded-lg px-6 py-2.5 text-xs font-semibold`}
          onClick={() => setDeleteModalOpen(false)}
        >
          Cancel
        </button>
        <button
          type="button"
          className="bg-primary-500 hover:bg-primary-500/80 text-white text-xs font-semibold rounded-lg px-6 py-2.5 flex items-center gap-2"
          onClick={handleDeleteLead}
          disabled={loading}
        >
          {buttonText}
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
        </button>
      </div>
    </div>
  </Modal>
  )
}

export default DeleteAlertModal