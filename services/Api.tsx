import { API_END_POINTS } from "./ApiEndpoints";
import { SplitApiSettings } from "./SplitApiSetting";

export const api = SplitApiSettings.injectEndpoints({
  endpoints: (builder) => ({
    /////////////////////////////<===MUTATIONS===>//////////////////////////////
    login: builder.mutation({
      query: (data) => ({
        url: API_END_POINTS.login,
        method: "POST",
        body: data,
      }),
    }),

    register: builder.mutation({
      query: (data) => ({
        url: API_END_POINTS.register,
        method: "POST",
        body: data,
      }),
    }),

    forgotPassword: builder.mutation({
      query: (data) => ({
        url: API_END_POINTS.forgotPassword,
        method: "POST",
        body: data,
      }),
    }),

    changePassword: builder.mutation({
      query: (data) => ({
        url: API_END_POINTS.changePassword,
        method: "POST",
        body: data,
      }),
    }),

    contactUs: builder.mutation({
      query: (data) => ({
        url: `${API_END_POINTS.createRvLead}/contact-us`,
        method: "POST",
        body: data,
      }),
    }),

    createRvLead: builder.mutation({
      query: (data) => ({
        url: API_END_POINTS.createRvLead,
        method: "POST",
        body: data,
      }),
    }),

    uploadRvLeadDocument: builder.mutation({
      query: ({ id, data }) => ({
        url: `${API_END_POINTS.createRvLead}/${id}/documents`,
        method: "POST",
        body: data,
        formData: true,
      }),
    }),

    createRvLeadSchedule: builder.mutation({
      query: ({ id, data }) => ({
        url: `${API_END_POINTS.createRvLead}/${id}/schedule-inspection`,
        method: "PUT",
        body: data,
      }),
    }),

    truckApplication: builder.mutation({
      query: (trackId) => ({
        url: `${API_END_POINTS.truckApplication}`,
        method: "POST",
        body: { trackId },
      }),
    }),

    setLeadStatus: builder.mutation({
      query: ({ id, data }) => ({
        url: `${API_END_POINTS.createRvLead}/${id}/admin-verify`,
        method: "PUT",
        body: data,
      }),
    }),

    deleteRvLead: builder.mutation({
      query: (id) => ({
        url: `${API_END_POINTS.createRvLead}/${id}`,
        method: "DELETE",
      }),
    }),

    deleteTeamMember: builder.mutation({
      query: (id) => ({
        url: `${API_END_POINTS.deleteTeamMember}/${id}`,
        method: "DELETE",
      }),
    }),

    createSlot: builder.mutation({
      query: (data) => ({
        url: `${API_END_POINTS.createSlot}/create`,
        method: "POST",
        body: data,
      }),
    }),

    deleteSlot: builder.mutation({
      query: (id) => ({
        url: `${API_END_POINTS.createSlot}/${id}`,
        method: "DELETE",
      }),
    }),

    updateSlot: builder.mutation({
      query: ({ id, data }) => ({
        url: `${API_END_POINTS.createSlot}/${id}/edit`,
        method: "PUT",
        body: data,
      }),
    }),

    updateTeamMemberStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `${API_END_POINTS.deleteTeamMember}/${id}/status`,
        method: "PUT",
        body: { status },
      }),
    }),

    deleteAppointment: builder.mutation({
      query: (id) => ({
        url: `${API_END_POINTS.createRvLead}/${id}/appointment`,
        method: "DELETE",
      }),
    }),

    cancelAppointment: builder.mutation({
      query: (data) => ({
        url: `${API_END_POINTS.createSlot}/appointment/cancel`,
        method: "POST",
        body: data,
      }),
    }),

    updateUser: builder.mutation({
      query: (data) => {
        const isFormData = typeof FormData !== 'undefined' && data instanceof FormData;
        return {
          url: API_END_POINTS.updateUser,
          method: "PUT",
          body: data,
          ...(isFormData ? { formData: true } : {}),
        };
      },
      invalidatesTags: (result, error, data) => [{ type: 'User', id: data?._id }],
    }),

    updateRvLeadSchedule: builder.mutation({
      query: ({ id, data }) => ({
        url: `${API_END_POINTS.updateRvLeadSchedule}/${id}`,
        method: "PUT",
        body: data,
      }),
    }),

    /////////////////////////////<===QUERIES===>////////////////////////////////

    getAllRvLeads: builder.query({
      query: (params) => ({
        url: API_END_POINTS.createRvLead,
        method: "GET",
        params,
      }),
    }),

    getLeadById: builder.query({
      query: (id) => ({
        url: `${API_END_POINTS.createRvLead}/lead/${id}`,
        method: "GET",
      }),
    }),

    getAllAvailableSlots: builder.query({
      query: (date) => ({
        url: `${API_END_POINTS.getAllAvailableSlots}`,
        method: "GET",
        params: date,
      }),
    }),

    getDashboardStats: builder.query({
      query: () => ({
        url: `${API_END_POINTS.createRvLead}/stats`,
        method: "GET",
      }),
    }),

    getLeadsStats: builder.query({
      query: () => ({
        url: `${API_END_POINTS.createRvLead}/monthly`,
        method: "GET",
      }),
    }),

    getRecentLeads: builder.query({
      query: () => ({
        url: `${API_END_POINTS.createRvLead}/recent`,
        method: "GET",
      }),
    }),

    getQuickActions: builder.query({
      query: () => ({
        url: `${API_END_POINTS.createRvLead}/quick-actions`,
        method: "GET",
      }),
    }),

    getTeamMembers: builder.query({
      query: () => ({
        url: `${API_END_POINTS.getTeamMembers}`,
        method: "GET",
      }),
    }),

    getTeamMembersStats: builder.query({
      query: () => ({
        url: `${API_END_POINTS.getTeamMembersStats}`,
        method: "GET",
      }),
    }),

    getAppointmentsStats: builder.query({
      query: () => ({
        url: `${API_END_POINTS.createRvLead}/appointment-stats`,
        method: "GET",
      }),
    }),

    getAllAppointments: builder.query({
      query: (params) => ({
        url: `${API_END_POINTS.getAllAppointments}`,
        method: "GET",
        params,
      }),
    }),

    getDocumentsStats: builder.query({
      query: () => ({
        url: `${API_END_POINTS.createRvLead}/document-stat`,
        method: "GET",
      }),
    }),

    getAllDocuments: builder.query({
      query: (params) => ({
        url: `${API_END_POINTS.createRvLead}/documents`,
        method: "GET",
        params,
      }),
    }),

    getSlotsStats: builder.query({
      query: () => ({
        url: `${API_END_POINTS.getSlotsStats}`,
        method: "GET",
      }),
    }),

        getUser: builder.query({
            query: () => ({
                url: API_END_POINTS.getUser,
                method: "GET",
            }),
        }),

        getAppointmentById: builder.query({
            query: (id) => ({
                url: `${API_END_POINTS.createSlot}/${id}`,
                method: "GET",
            }),
        }),

    // }),
  }),
});


export const {
    /////////////////////////////<===MUTATIONS===>//////////////////////////////
    useLoginMutation,
    useRegisterMutation,
    useCreateRvLeadMutation,
    useUploadRvLeadDocumentMutation,
    useCreateRvLeadScheduleMutation,
    useTruckApplicationMutation,
    useForgotPasswordMutation,
    useSetLeadStatusMutation,
    useDeleteRvLeadMutation,
    useDeleteTeamMemberMutation,
    useChangePasswordMutation,
    useContactUsMutation,
    useCreateSlotMutation,
    useDeleteSlotMutation,
    useUpdateSlotMutation,
    useUpdateTeamMemberStatusMutation,
    useDeleteAppointmentMutation,
    useCancelAppointmentMutation,
    useUpdateUserMutation,
    useUpdateRvLeadScheduleMutation,

     /////////////////////////////<===QUERIES===>////////////////////////////////
    useGetAllRvLeadsQuery,
    useGetAllAvailableSlotsQuery,
    useGetLeadByIdQuery,
    useGetDashboardStatsQuery,
    useGetLeadsStatsQuery,
    useGetRecentLeadsQuery,
    useGetQuickActionsQuery,
    useGetTeamMembersQuery,
    useGetTeamMembersStatsQuery,
    useGetAppointmentsStatsQuery,
    useGetAllAppointmentsQuery,
    useGetDocumentsStatsQuery,
    useGetAllDocumentsQuery,
    useGetSlotsStatsQuery,
    useGetUserQuery,
    useGetAppointmentByIdQuery,
    
} = api;
