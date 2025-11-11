import React, { useState, useMemo } from 'react';
import { FiFilter, FiMoreHorizontal } from 'react-icons/fi';
import { FaArrowUp, FaArrowDown } from 'react-icons/fa';
import { Order } from '@/lib/types';

interface OrdersTableProps {
  orders: Order[];
}

type SortColumn = keyof Order | null | undefined;
type SortDirection = 'asc' | 'desc';

const OrdersTable: React.FC<OrdersTableProps> = ({ orders }) => {
  const [sortColumn, setSortColumn] = useState<SortColumn>('time');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const handleSort = (column: SortColumn) => {
    if (column === sortColumn) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  const sortedOrders = useMemo(() => {
    if (!sortColumn) return orders;
    return [...orders].sort((a, b) => {
      const aValue = a[sortColumn] ?? '';
      const bValue = b[sortColumn] ?? '';
      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  }, [orders, sortColumn, sortDirection]);

  const renderSortIcon = (column: SortColumn) => {
    if (sortColumn !== column) {
      return <FaArrowUp size={12} className='text-gray-700 ' />;
    }
    return sortDirection === 'asc' ? (
      <FaArrowUp size={12} />
    ) : (
      <FaArrowDown size={12} />
    );
  };

  const cellClass = 'px-4 py-3 whitespace-nowrap border-r border-gray-50';
  const headerClass =
    'px-4 py-3 font-extrabold whitespace-nowrap border-r border-gray-50 ';

  return (
    <div className='overflow-x-auto w-full  bg-gray-50 rounded-md border-b-1 border-b-gray-200 rounded-t-md'>
      <table className='min-w-full w-full text-sm text-left text-gray-700'>
        <thead className='text-xs text-gray-700 font-bold uppercase bg-gray-50 border-b border-gray-50'>
          <tr>
            <th scope='col' className={`${headerClass}`}>
              <button
                onClick={() => handleSort('time')}
                className='flex items-center gap-1 hover:text-gray-800 cursor-pointer '
              >
                Time {renderSortIcon('time')}{' '}
                <FiFilter size={14} className='ml-1 text-gray-700' />
              </button>
            </th>
            <th scope='col' className={`${headerClass}`}>
              <button
                onClick={() => handleSort('client')}
                className='flex items-center gap-1 hover:text-gray-800 cursor-pointer '
              >
                Client {renderSortIcon('client')}
              </button>
            </th>
            <th scope='col' className={`${headerClass}`}>
              Ticker
            </th>
            <th scope='col' className={`${headerClass}`}>
              <button
                onClick={() => handleSort('side')}
                className='flex items-center gap-1 hover:text-gray-800 cursor-pointer'
              >
                Side <FiFilter size={14} className='ml-1 text-gray-700' />
              </button>
            </th>
            <th scope='col' className={`${headerClass}`}>
              <button
                onClick={() => handleSort('product')}
                className='flex items-center gap-1 hover:text-gray-800 cursor-pointer'
              >
                Product {renderSortIcon('product')}{' '}
                <FiFilter size={14} className='ml-1 text-gray-700' />
              </button>
            </th>
            <th scope='col' className={`${headerClass} text-right`}>
              <button
                onClick={() => handleSort('qtyTotal')}
                className='flex items-center gap-1 hover:text-gray-800 cursor-pointer ml-auto'
              >
                Qty (Executed/Total) {renderSortIcon('qtyTotal')}
              </button>
            </th>
            <th scope='col' className={`${headerClass} text-right`}>
              <button
                onClick={() => handleSort('price')}
                className='flex items-center gap-1 hover:text-gray-800 cursor-pointer ml-auto'
              >
                Price {renderSortIcon('price')}
              </button>
            </th>
            <th
              scope='col'
              className='px-4 py-3 font-extrabold text-center whitespace-nowrap'
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedOrders.length === 0 ? (
            <tr>
              <td
                colSpan={8}
                className='text-center py-10 text-gray-500 border-r border-gray-50 last:border-r-0'
              >
                No open orders found.
              </td>
            </tr>
          ) : (
            sortedOrders.map((order) => (
              <tr
                key={order.id}
                className='bg-white border-b border-gray-50 hover:bg-gray-50'
              >
                <td className={`${cellClass}`}>{order.time}</td>
                <td className={`${cellClass}`}>{order.client}</td>
                <td
                  className={`${cellClass} font-medium text-gray-900 flex items-center gap-1`}
                >
                  {order.ticker}
                  {order.statusIcon && (
                    <span className='text-blue-500 text-[10px] leading-none'>
                      ((o))
                    </span>
                  )}
                </td>
                <td
                  className={`${cellClass} font-medium ${
                    order.side === 'Buy' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {order.side}
                </td>
                <td className={`${cellClass}`}>{order.product}</td>
                <td className={`${cellClass} text-right`}>
                  {`${order.qtyExecuted}/${order.qtyTotal}`}
                </td>
                <td className={`${cellClass} text-right`}>
                  {order.price.toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
                <td className='px-4 py-3 text-center whitespace-nowrap'>
                  <button className='text-gray-500 hover:text-gray-800 p-1'>
                    <FiMoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default OrdersTable;
