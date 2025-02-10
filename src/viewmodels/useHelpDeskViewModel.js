import React, {useState} from 'react';

const useHelpDeskViewModel = () => {
    const [HelpData, setHelpData] = useState([
        {
            id: 1,
            title: 'Pending Orders',
            titleUrdu: 'زیر التواء آرڈرز',
            description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusa tium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.',
        },
        {
            id: 2,
            title: 'Dealer Account Balance',
            titleUrdu: 'ڈیلر کے لئے قیمت',
            description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusa tium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis ',
        },
        {
            id: 3,
            title: 'Dealer Transfer Price',
            titleUrdu: 'ڈیلر ٹرانسفر پرائس',
            description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusa tium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis',
        },
        {
            id: 4,
            title: 'Product Price List',
            titleUrdu: 'مصنوعات کی قیمتوں کی فہرست',
            description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusa tium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis quasi',
        },
        {
            id: 5,
            title: 'Sales Profile',
            titleUrdu: 'سیلز پروفائل',
            description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusa tium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis.',
        },
        {
            id: 6,
            title: 'Sales Order Report',
            titleUrdu: 'سیل آرڈر رپورٹ',
            description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusa tium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis',
        },
        {
            id: 7,
            title: 'Invoice Report',
            titleUrdu: 'انوائس رپورٹ',
            description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusa tium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis ',
        },
        {
            id: 8,
            title: 'FFC Fertlizers',
            titleUrdu: 'ایف ایف سی کی کھادیں',
            description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusa tium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis ',
        },
        {
            id: 9,
            title: 'Kashtkaar Desk',
            titleUrdu: 'کاشتکار ڈیسک',
            description: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusa tium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis ',
        },
    ]);
    
    const toggleAccordion = (index, isClose) => {
        let temp = [...HelpData];
        if (isClose) {
        temp[index].isOpen = false;
        } else {
        temp[index].isOpen = !temp[index].isOpen;
        }
        setHelpData(temp);
      };

  return {
    states: {
      HelpData,
    },
    functions: {
      toggleAccordion,
    },
  };
};

export default useHelpDeskViewModel;