import {useState} from 'react';

const useFfcViewModel = () => {
  const [tab, setTab] = useState('ffc');
  const data = [
    {id: 1, validity: '15-Oct to 1st Dec 2025', url: ''},
    {id: 2, validity: '15-Oct to 2nd Dec 2025', url: ''},
    {id: 3, validity: '15-Oct to 3rd Dec 2025', url: ''},
    {id: 4, validity: '15-Oct to 4th Dec 2025', url: ''},
    {id: 5, validity: '15-Oct to 5th Dec 2025', url: ''},
    {id: 6, validity: '15-Oct to 6th Dec 2025', url: ''},
    {id: 7, validity: '15-Oct to 7th Dec 2025', url: ''},
    {id: 8, validity: '15-Oct to 8th Dec 2025', url: ''},
    {id: 9, validity: '15-Oct to 9th Dec 2025', url: ''},
    {id: 10, validity: '15-Oct to 10th Dec 2025', url: ''},
  ];

  const toggleTab = id => {
    console.log(id);
    setTab(id);
  };

  return {
    states: {
      data,
      tab,
    },
    functions: {
      toggleTab,
    },
  };
};

export default useFfcViewModel;
