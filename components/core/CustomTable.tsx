import React from 'react'
import MainHeading from './MainHeading'
import TablePagination from './TablePagination'
import dynamic from 'next/dynamic';
import TableSkeleton from '../skeleton/TableSkeleton';

const DataTable = dynamic(() => import('react-data-table-component'), { ssr: false });

const CustomTable = (props: any) => {
  return (
    <div className='bg-white rounded-2xl p-4 shadow shadow-primary-150 w-full'>
      <div className='flex items-center justify-between w-full mb-2'>
        <MainHeading title={props.title} />
        {props.rightComponent}

      </div>

      <DataTable
        columns={props.columns}
        data={props.data}
        progressPending={props.isLoading}
        progressComponent={<TableSkeleton />}
        noHeader
        pagination={false}
        highlightOnHover
        customStyles={{
          table: {
            style: {
              borderRadius: '20px !important',
              border: 'none'
            },
          },
          rows: {
            style: {
              borderBottom: 'none !important',
              minHeight: '4rem',
              background: '#fff',


            },
            highlightOnHoverStyle: {
              backgroundColor: '#ffffff',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
              transform: 'scale(1)',
              borderRadius: '20px',
              zIndex: 1,
              // transition: 'all 0.1s ease-in-out',
              cursor: 'pointer',
            },
          },
          headRow: {
            style: {
              borderBottom: 'none',
              borderTopLeftRadius: '20px !important',
              borderTopRightRadius: '20px !important',
            }
          },
          headCells: {
            style: {
              fontWeight: 500,
              fontSize: '0.75rem',
              borderBottom: 'none',
              color: '#050F24 !important',
              // textAlign: 'center',
              // justifyContent: 'center'

            },
          },
          cells: {
            style: {
              fontSize: '0.75rem',
              color: '#6F757E !important',
              // fontFamily: 'Poppins, sans-serif',
              // textAlign: 'center',
              // justifyContent: 'center'

            },
          },
        }}
        responsive
        onRowClicked={props.onRowClicked}
      />
      {props.totalPages > 0 && !props.isLoading && (
        <TablePagination currentPage={props.currentPage} totalPages={props.totalPages} onPageChange={props.onPageChange} />
      )}
    </div>
  )
}

export default CustomTable