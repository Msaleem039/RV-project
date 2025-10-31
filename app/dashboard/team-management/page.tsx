'use client';
import AdminIcon from '@/assets/custom-icons/dashboard/AdminIcon';
import PersonIcon from '@/assets/custom-icons/dashboard/PersonIcon';
import ReviewIcon from '@/assets/custom-icons/dashboard/ReviewIcon';
import VirtualIcon from '@/assets/custom-icons/dashboard/VirtualIcon';
import CustomTable from '@/components/core/CustomTable';
import StatusBadge from '@/components/core/StatusBadge';
import MainHeader from '@/components/dashboard/MainHeader';
import SummaryCard from '@/components/dashboard/SummaryCard';
import { PlusIcon } from 'lucide-react';
import React, { useState } from 'react';
import ActionPopup, { ActionItem } from "@/components/core/ActionPopup";
import ActionDeleteIcon from "@/assets/custom-icons/ActionDeleteIcon";
import ActionEditIcon from "@/assets/custom-icons/ActionEditIcon";
import ActionViewIcon from "@/assets/custom-icons/ActionViewIcon";
import Modal from '@/components/core/Modal';
import AddTeamMemberForm from '@/components/dashboard/AddTeamMemberForm';
import { useDeleteTeamMemberMutation, useGetTeamMembersQuery, useGetTeamMembersStatsQuery, useRegisterMutation, useUpdateTeamMemberStatusMutation } from '@/services/Api';
import { toast } from 'sonner';
import { format } from 'date-fns';
import DeleteAlertModal from '@/components/core/DeleteAlertModal';
import TableSkeleton from '@/components/skeleton/TableSkeleton';



interface TeamMember {
    name?: string;
    email?: string;
    role?: string;
    // leadsAssigned?: number;
    lastLogin?: string;
    status?: string;
}

const columns = [
    {
        name: 'Member',
        selector: (row: TeamMember) => row?.name,
        grow: 2,
        minWidth: '9.375rem',

        cell: (row: TeamMember) => <span >{row.name || '--'}</span>,
    },
    {
        name: 'Mail',
        selector: (row: TeamMember) => row.email,
        grow: 2,
        minWidth: '12.5rem',

        cell: (row: TeamMember) => <span >{row.email || '--'}</span>,
    },
    {
        name: 'Role',
        selector: (row: TeamMember) => row.role,
        grow: 2,
        minWidth: '100px',

        cell: (row: TeamMember) => <span >{row.role}</span>,
    },
    // {
    //     name: 'Leads Assigned',
    //     selector: (row: TeamMember) => row.leadsAssigned,
    //     grow: 2,

    //     center: true,
    //     cell: (row: TeamMember) => <span >{row.leadsAssigned}</span>,
    // },
    // {
    //     name: 'Last Login',
    //     selector: (row: any) => row.lastLogin,
    //     cell: (row: any) => (
    //         <span >
    //             {format(new Date(row.lastLogin), 'dd-MMM-yy')}
    //         </span>
    //     ),
    //     grow: 2,
    //     minWidth: '9.375rem',

    // },
    {
        name: 'Status',
        selector: (row: TeamMember) => row.status,
        cell: (row: TeamMember) => (
            <StatusBadge
                color={row.status}
            >
                {row.status}
            </StatusBadge>
        ),
        grow: 2,
        minWidth: '9.375rem',
    },
];



const TeamManagementPage = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [register, { isLoading }] = useRegisterMutation();
    const [deleteModalOpen, setDeleteModalOpen] = React.useState(false);
    const [selectedTeamMember, setSelectedTeamMember] = React.useState<any>(null);
    const { data: teamMembers, isLoading: isLoadingTeamMembers, refetch } = useGetTeamMembersQuery({page: currentPage, limit: 10});
    // const { data: teamMembersStats, isLoading: isLoadingTeamMembersStats, refetch: refetchStats } = useGetTeamMembersStatsQuery({});
    const [deleteTeamMember, { isLoading: isLoadingDeleteTeamMember }] = useDeleteTeamMemberMutation();
    console.log(teamMembers);
    const [modalOpen, setModalOpen] = React.useState(false);
    const [statusModalOpen, setStatusModalOpen] = useState(false);
    const [statusAction, setStatusAction] = useState<"active" | "inactive" | null>(null);
    const [updateTeamMemberStatus, { isLoading: isUpdatingStatus }] = useUpdateTeamMemberStatusMutation();


    const columnsWithActions = [
        ...columns,
        {
            name: "Actions",
            cell: (row: any) => {
                const actions: ActionItem[] = [
                    {
                        label: "Active",
                        icon: <ActionViewIcon />,
                        onClick: () => {
                            setSelectedTeamMember(row);
                            setStatusAction("active");
                            setStatusModalOpen(true);
                        },
                    },
                    {
                        label: "Deactive",
                        icon: <ActionViewIcon />,
                        onClick: () => {
                            setSelectedTeamMember(row);
                            setStatusAction("inactive");
                            setStatusModalOpen(true);
                        },
                    },
                    {
                        label: "Delete",
                        icon: <ActionDeleteIcon />,
                        onClick: () => {
                            if(row?.role === 'superadmin') {
                                toast.error('Super admin cannot be deleted');
                                return;
                            }
                            setSelectedTeamMember(row);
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
    const handleRegister = async (data: any) => {
        console.log(data);
        await register(data).unwrap().then((res) => {
            console.log(res);
            refetch();
            setModalOpen(false);
            toast.success(res.message || 'Team member added successfully');
        }).catch((err) => {
            toast.error(err.data.message || 'Failed to add team member');
        });

    }

    const summaryCards = [
        {
            icon: <PersonIcon />, // replace with your actual icon
            value: teamMembers?.data?.stats?.totalMembers || 0,
            label: 'Total Members',
            percent: '55%',
        },
        {
            icon: <AdminIcon />,
            value: teamMembers?.data?.stats?.superAdmins || 0,
            label: 'Super Admins',
            percent: '55%',
        },
        {
            icon: <VirtualIcon />,
            value: teamMembers?.data?.stats?.virtualAssistants || 0,
            label: 'Virtual Assistants',
            percent: '55%',
        },
        {
            icon: <ReviewIcon />,
            value: teamMembers?.data?.stats?.reviewers || 0,
            label: 'Reviewers',
            percent: '55%',
        },
    ];

    const handleDeleteLead = async () => {
        console.log({selectedTeamMember});
        
        await deleteTeamMember(selectedTeamMember?.id).unwrap().then((res) => {
            toast.success(res.message || 'Team member deleted successfully');
            setDeleteModalOpen(false);
            setSelectedTeamMember(null);
            refetch();
        }).catch((err) => {
            toast.error(err.data.message || 'Failed to delete team member');
        });
    }
    return (
        <>
            <div className="flex flex-col gap-6">
                <MainHeader
                    title="Overview"
                    buttonText="Add Team Members"
                    icon={<PlusIcon size={16} />}
                    onButtonClick={() => setModalOpen(true)}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {summaryCards.map((card, idx) => (
                        <SummaryCard
                            key={idx}
                            icon={card.icon}
                            value={card.value}
                            label={card.label}
                            percent={card.percent}
                            loading={isLoadingTeamMembers}
                        />
                    ))}
                </div>
             
                <CustomTable
                    title='Team Members'
                    columns={columnsWithActions}
                    data={teamMembers?.data?.users || []}
                    currentPage={teamMembers?.data?.currentPage || 1}
                    totalPages={teamMembers?.data?.totalPages || 1}
                    onPageChange={(page:any) => {
                        setCurrentPage(page);
                    }}
                    isLoading={isLoadingTeamMembers}
                />
             
                <Modal open={modalOpen} onClose={() => setModalOpen(false)} size='sm'>
                    <AddTeamMemberForm onCancel={() => setModalOpen(false)} onSubmit={handleRegister} loading={isLoading} />
                </Modal>
            </div>
            <DeleteAlertModal
                deleteModalOpen={deleteModalOpen}
                setDeleteModalOpen={setDeleteModalOpen}
                handleDeleteLead={handleDeleteLead}
                loading={isLoadingDeleteTeamMember}
                title='Confirm Delete'
                description='Are you sure you want to delete this team member? This action cannot be undone.'
            />
            <DeleteAlertModal
                deleteModalOpen={statusModalOpen}
                setDeleteModalOpen={setStatusModalOpen}
                handleDeleteLead={async () => {
                    if (!selectedTeamMember || !statusAction) return;
                    await updateTeamMemberStatus({ id: selectedTeamMember.id, status: statusAction })
                        .unwrap()
                        .then((res) => {
                            toast.success(res.message || `Team member ${statusAction === 'active' ? 'activated' : 'deactivated'} successfully`);
                            setStatusModalOpen(false);
                            setSelectedTeamMember(null);
                            refetch();
                        })
                        .catch((err) => {
                            toast.error(err.data.message || `Failed to ${statusAction} team member`);
                        });
                }}
                loading={isUpdatingStatus}
                title={`Confirm ${statusAction === 'active' ? 'Activate' : 'Deactivate'}`}
                description={`Are you sure you want to ${statusAction} this team member?`}
                buttonText='Save'
            />
        </>
    )
}

export default TeamManagementPage;