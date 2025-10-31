import React from 'react';
import DataTable from 'react-data-table-component';

interface RecentLeadsTableProps {
  columns: any[];
  data: any[];
  title?: string;
}

const RecentLeadsTable: React.FC<RecentLeadsTableProps> = ({ columns, data, title = 'Recent Leads' }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100 col-span-2">
      <span className="text-gray-900 text-lg font-semibold mb-4 block">{title}</span>
      <DataTable
        columns={columns}
        data={data}
        noHeader
        pagination={false}
        customStyles={{
          table: {
            style: {
              borderRadius: '18px',
              overflow: 'hidden',
              background: '#F9FAFB',
            },
          },
          rows: {
            style: {
              minHeight: '4rem',
              borderBottom: '1px solid #F3F4F6',
              background: '#fff',
              transition: 'box-shadow 0.2s',
              boxShadow: '0 0 0 0 transparent',
            },
            highlightOnHoverStyle: {
              backgroundColor: '#F5F6FA',
              boxShadow: '0 2px 8px 0 rgba(0,0,0,0.03)',
            },
          },
          headCells: {
            style: {
              fontWeight: 700,
              fontSize: '1rem',
              color: '#222',
              background: 'transparent',
              borderBottom: '1px solid #F3F4F6',
              paddingTop: '18px',
              paddingBottom: '18px',
            },
          },
          cells: {
            style: {
              fontSize: '15px',
              color: '#444',
              paddingTop: '18px',
              paddingBottom: '18px',
            },
          },
        }}
        responsive
      />
    </div>
  );
};

export default RecentLeadsTable; 