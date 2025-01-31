import React from 'react'

const useNotificationsViewModel = () => {
  const data = [
    {
        id: 1,
        NotifNo: 4,
        title: 'Orders Information',
        titleUrdu: 'آرڈر کی معلومات',
    },
    {
        id: 2,
        NotifNo: 4,
        title: 'Invoice Information',
        titleUrdu: 'انوائس کی معلومات',
    },
    {
        id: 3,
        NotifNo: 0,
        title: 'Orders Cancellation',
        titleUrdu: 'منسوخی کے احکامات',
    },
    {
        id: 4,
        NotifNo: 4,
        title: 'Invoice Cancellation',
        titleUrdu: 'رسید کی منسوخی',
    },
    {
        id: 5,
        NotifNo: 4,
        title: 'FI Receipts',
        titleUrdu: 'ایف آئی  رسیدیں',
    },
    {
        id: 6,
        NotifNo: 0,
        title: 'FI Cancellations',
        titleUrdu: 'ایف آئی منسوخیاں   ',
    },
    {
        id: 7,
        NotifNo: 0,
        title: 'Others',
        titleUrdu: 'دوسرے',
    },
];
  return {
    states: {
        data
    },
  };
}

export default useNotificationsViewModel