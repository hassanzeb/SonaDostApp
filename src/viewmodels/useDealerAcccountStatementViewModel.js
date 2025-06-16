import moment from 'moment';
import {useState} from 'react';

const useDealerAcccountStatementViewModel = () => {
  const [dates, setDates] = useState({fromDate: '', toDate: ''});

  const onSelectDate = (key, value) => {
    setDates({...dates, [key]: moment(value).format('DD/MM/YYYY')});
  };

  return {
    states: {
      dates,
    },
    functions: {
      onSelectDate,
    },
  };
};
export default useDealerAcccountStatementViewModel;
