'use client';
import React, {   useState } from 'react';
import CustomTable from '@/components/core/CustomTable';
import StatusBadge from '@/components/core/StatusBadge';
import { Loader2, MenuIcon, } from 'lucide-react';
import BulkActionIcon from '@/assets/custom-icons/dashboard/BulkActionIcon';
import SearchIcon from '@/assets/custom-icons/dashboard/SearchIcon';
import FilterIcon from '@/assets/custom-icons/dashboard/FilterIcon';
import ActionPopup, { ActionItem } from '@/components/core/ActionPopup';
import ActionViewIcon from '@/assets/custom-icons/ActionViewIcon';
import ActionDeleteIcon from '@/assets/custom-icons/ActionDeleteIcon';
import { useDeleteRvLeadMutation, useGetAllRvLeadsQuery, useSetLeadStatusMutation } from '@/services/Api';
import { format } from "date-fns";
import ApproveIcon from '@/assets/custom-icons/dashboard/ApproveIcon';
import RejectIcon from '@/assets/custom-icons/dashboard/RejectIcon';
import { toast } from 'sonner';
import Modal from '@/components/core/Modal';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import DeleteAlertModal from '@/components/core/DeleteAlertModal';
import LeadDetailModal from '@/components/dashboard/LeadDetailModal';
import { CSVLink } from 'react-csv';

const columns = [
  {
    name: 'Tracking ID',
    selector: (row: any) => row.formAccessUuid,
    grow: 2,
    cell: (row: any) => (
      <div className="flex items-center gap-2  ">
        {/* <img src={row.avatar} alt={row.name} className="w-8 h-8 rounded-full object-cover border-2 border-white shadow" /> */}
        <span className="  font-normal truncate   max-w-[200px]">{row?._id || '--'}</span>
      </div>
    ),
    minWidth: '200px',
  },
  {
    name: 'Mail',
    selector: (row: any) => row.contact?.email,
    grow: 2,
    cell: (row: any) => <span >{row.contact?.email || '--'}</span>,
    minWidth: '200px',

  },
  {
    name: 'Document',
    selector: (row: any) => row.documents[0]?.url,
    grow: 2,

    minWidth: '330px',
    cell: (row: any) => (
      <span >
        {row.documents[0]?.url || '--'}
        {/* <span className="text-primary-500 text-xs ml-1">({row.documents[0]?.type})</span> */}
      </span>
    ),
  },
  {
    name: 'Submitted Date',
    selector: (row: any) => row.formSubmittedAt,
    grow: 1.2,
    cell: (row: any) => (
      <span >
        {format(row.formSubmittedAt, 'dd-MMM-yy')} <span className="text-primary-500 text-xs ml-1">({format(row.formSubmittedAt, 'HH:mm')})</span>
      </span>
    ),
    minWidth: '200px',

  },
  {
    name: 'Status',
    selector: (row: any) => row?.status,
    grow: 1.2,
    cell: (row: any) => (
      <StatusBadge color={row?.status?.toLowerCase() || 'pending'}>{row?.status?.toLowerCase() || 'pending'}</StatusBadge>
    ),
    minWidth: '200px',

  },

];

 

const LeadManagementPage = () => {
  const [selectedLead, setSelectedLead] = useState<any>(null);
  const [modalType, setModalType] = useState<'approve' | 'reject' | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [leadDetailModalOpen, setLeadDetailModalOpen] = useState(false);
  const { data: rvLeads, isLoading: isLoadingLeads, refetch } = useGetAllRvLeadsQuery({ page: currentPage, limit: 10 });
  const [setLeadStatus, { isLoading: isSettingStatus, isSuccess }] = useSetLeadStatusMutation();
  const [deleteRvLead, { isLoading: isDeletingLead, isSuccess: isDeletedLead }] = useDeleteRvLeadMutation();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [leadToDelete, setLeadToDelete] = useState<any>(null);
  const [search, setSearch] = useState('');

  console.log({ selectedLead });
  const data = rvLeads?.data?.leads;
  const filteredData = search
    ? data?.filter((lead: any) =>
        lead.contact?.email?.toLowerCase().includes(search.toLowerCase())
      )
    : data;
  const paginationData = rvLeads?.data?.pagination;
  const formik = useFormik({
    initialValues: { reason: '' },
    validationSchema: Yup.object({
      reason: Yup.string().required('Reason is required'),
    }),
    onSubmit: (values, { resetForm }) => {
      if (!selectedLead) return;
      setLeadStatus({
        id: selectedLead._id,
        data: {
          status: modalType === 'approve' ? 'verified' : 'rejected',
          adminMessage: values.reason,
        },
      }).unwrap().then((res) => {
        toast.success(res.message || 'Lead status updated successfully');
        resetForm();
        setModalOpen(false);
        setModalType(null);
        refetch();
      }).catch((err) => {
        toast.error(err.data.message || 'Something went wrong');
      });

    },
  });

  // CSV Export setup
  const csvHeaders = [
    { label: 'Tracking ID', key: '_id' },
    { label: 'Mail', key: 'contact.email' },
    { label: 'Document', key: 'documents[0].url' },
    { label: 'Submitted Date', key: 'formSubmittedAt' },
    { label: 'Status', key: 'status' },
  ];
  // const fileUrl = process.env.NEXT_PUBLIC_FILES_URL + file?.url;
  // Helper to flatten nested fields for CSV
  const flattenLead = (lead: any) => ({
    _id: lead?._id || '',
    'contact.email': lead?.contact?.email || '',
    'documents[0].url':  !!lead?.documents?.[0]?.url ? process.env.NEXT_PUBLIC_FILES_URL + lead?.documents?.[0]?.url : '--',
    formSubmittedAt: lead?.formSubmittedAt ? format(lead.formSubmittedAt, 'dd-MMM-yy HH:mm') : '',
    status: lead?.status || '',
  });
  const csvData = (filteredData || []).map(flattenLead);

  const columnsWithActions = [
    ...columns,
    {
      name: "Actions",
      cell: (row: any) => {
        const actions: ActionItem[] = [
          {
            label: "View",
            icon: <ActionViewIcon />,
            onClick: () => {
              setSelectedLead(row);
              setLeadDetailModalOpen(true);
            },
          },
          {
            label: "Approve",
            icon: <ApproveIcon />,
            onClick: () => {
              setSelectedLead(row);
              setModalType('approve');
              setModalOpen(true);
            },
          },
          {
            label: "Reject",
            icon: <RejectIcon />,
            onClick: () => {
              setSelectedLead(row);
              setModalType('reject');
              setModalOpen(true);
            },
          },
          {
            label: "Delete",
            icon: <ActionDeleteIcon />,
            onClick: () => {
              setSelectedLead(row);
              setLeadToDelete(row);
              setDeleteModalOpen(true);
            },
          },
        ];
        return <ActionPopup actions={actions} />;
      },
      ignoreRowClick: true,
      allowOverflow: true,
      button: true,
      center: true,
    },
  ];
  const handleDeleteLead = () => {
    if (leadToDelete) {
      deleteRvLead(leadToDelete._id).unwrap().then((res) => {
        toast.success(res.message || 'Lead deleted successfully');
        setDeleteModalOpen(false);
        setLeadToDelete(null);
        refetch();
      }).catch((err) => {
        toast.error(err.data.message || 'Something went wrong');
      });
    }
  }
  const handleSubmitReview = (values: any) => {
    if (!selectedLead) return;
    setLeadStatus({
      id: selectedLead._id,
      data: {
        status: values.reviewDecision === 'approved' ? 'verified' : 'rejected',
        adminMessage: values.reviewComment,
      },
    }).unwrap().then((res) => {
      toast.success(res.message || 'Lead review updated successfully');
      setLeadDetailModalOpen(false);
      refetch();
    }).catch((err) => {
      toast.error(err.data.message || 'Something went wrong');
    });
  }
  return (
    <>
      <div className="flex flex-col gap-6">
        <CustomTable
          title="All Leads"
          rightComponent={
            <div className='flex items-center gap-2'>
              <button className='bg-white text-gray-300   px-4   rounded-md  items-center gap-2 flex lg:hidden'>
                <MenuIcon size={24} />
              </button>
              <div className='hidden items-center gap-2 lg:flex'>
                <div className="flex items-center bg-white border border-gray-400 rounded-lg px-4 py-1.5   min-w-[150px] max-w-[350px]   shadow-sm">
                  <SearchIcon />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="flex-1 bg-transparent outline-none text-gray-300 placeholder:text-gray-200 text-sm px-2"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                  />
                  <button className="ml-2 p-1 rounded-full hover:bg-gray-100 transition">
                    <FilterIcon />
                  </button>
                </div>
             
                <CSVLink
                  data={csvData}
                  headers={csvHeaders}
                  filename="leads.csv"
                  className="bg-primary-500 hover:bg-primary-500/80 text-white px-4 py-3.5 rounded-md flex items-center gap-2 no-underline"
                  style={{ marginLeft: 8 }}
                >
                  <BulkActionIcon />
                  <span className='text-xs font-semibold'>Export Leads</span>
                </CSVLink>
              </div>
            </div>
          }
          columns={columnsWithActions}
          data={filteredData}
          currentPage={currentPage}
          totalPages={paginationData?.totalPages}
          onPageChange={(page: number) => setCurrentPage(page)}
          isLoading={isLoadingLeads}
        />
      </div>
      <Modal open={modalOpen} onClose={() => { setModalOpen(false); formik.resetForm(); }} size="sm">
        <div className="w-full">
          <div className="text-primary-500 font-semibold text-sm mb-2">
            {modalType === 'approve' ? 'REASON FOR APPROVING' : 'REASON FOR REJECTING'}
          </div>
          <div className="text-gray-200/70 mb-4 text-xs">
            Add Your Reason For {modalType === 'approve' ? 'Approving' : 'Rejecting'} Client Lead.
          </div>
          <form onSubmit={formik.handleSubmit}>
            <label className="block text-gray-300 mb-2 text-xs font-medium">Reason</label>
            <textarea
              name="reason"
              value={formik.values.reason}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Type Here...."
              className="w-full rounded-lg border border-gray-400 px-4 py-3  min-h-[100px] focus:outline-none focus:ring-2 focus:ring-primary-500 placeholder:text-gray-200 placeholder:text-sm "
            />
            {formik.touched.reason && formik.errors.reason && (
              <div className="text-red-500 text-xs mb-2">{formik.errors.reason}</div>
            )}
            <div className="flex gap-3 justify-end mt-6">
              <button
                type="button"
                className="border border-primary-500 text-primary-500 bg-white rounded-lg px-6 py-3 text-xs font-semibold"
                onClick={() => { setModalOpen(false); formik.resetForm(); }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-primary-500 hover:bg-primary-500/80 text-white text-xs font-semibold rounded-lg px-6 py-3 flex items-center gap-2 cursor-pointer"
                disabled={isSettingStatus}
              >
                {modalType === 'approve' ? 'Send Approval' : 'Send Rejection'}
                {isSettingStatus && <Loader2 className="w-4 h-4 animate-spin" />}
              </button>
            </div>
          </form>
        </div>
      </Modal>
      <LeadDetailModal modalOpen={leadDetailModalOpen} setModalOpen={setLeadDetailModalOpen} data={selectedLead} onHandleSubmit={handleSubmitReview} loading={isSettingStatus} />
      <DeleteAlertModal deleteModalOpen={deleteModalOpen} setDeleteModalOpen={setDeleteModalOpen} handleDeleteLead={handleDeleteLead} loading={isDeletingLead} />
    </>
  );
};

export default LeadManagementPage; 