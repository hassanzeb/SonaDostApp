import {useDispatch, useSelector} from 'react-redux';
import {setErrorModal, setModalState} from '../redux/generalSlice';
import useErrorHandlingHook from '../hooks/useErrorHandlingHook';
import {get, post} from '../api';
import endpoints from '../api/endpoints';
import {useCallback, useRef, useState} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import Clipboard from '@react-native-clipboard/clipboard';
import {showToast} from '../utils';
import {InteractionManager} from 'react-native';

const useTopUpRequestViewModel = () => {
  const dispatch = useDispatch();
  const scrollViewRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [topupLoading, setTopUpLoading] = useState(false);
  const [data, setData] = useState([]);
  const [billId, setBillId] = useState(null);
  const {user} = useSelector(state => state.auth);
  const {topupreqModal, topupsuccessModal, balances} = useSelector(
    state => state.general,
  );
  const {apiData, setterForApiData, checkForError, resetStates} =
    useErrorHandlingHook({
      Amount: '',
    });

  const fetchTopUpRequests = async () => {
    let apiData = {
      $filter: `Customer eq '${user?.CUSTCODE}' and Channel eq 'SA'`,
    };
    try {
      setTopUpLoading(true);
      const res = await get(endpoints.topup.getAllRequests, apiData);
      if (res?.d?.results?.length > 0) {
        setData(res?.d?.results);
        return;
      }
      setData([]);
    } catch (e) {
      console.log('Error', e);
    } finally {
      setTopUpLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchTopUpRequests();
    }, [topupsuccessModal]),
  );

  const copyToClipboard = id => {
    Clipboard.setString(id ? id : billId);
    showToast({type: 'success', message: '1 Bill ID copied to clipboard'});
  };

  const handleTopUpRequest = async () => {
    try {
      let isAllowed = checkForError();
      if (isAllowed) {
        let data = {
          Customer: user?.CUSTCODE,
          Reason: 'For Order',
          Status: '02',
          Amount: apiData?.Amount,
          Channel: 'SA',
        };
        setLoading(true);
        let res = await post(endpoints.topup.createNewTopUp, data);
        if (res?.d?.Msg !== 'Record created Successfully.') {
          InteractionManager.runAfterInteractions(() => {
            dispatch(setModalState({type: 'topup', show: false}));
          });
          throw new Error(res?.d?.Msg);
        }

        setBillId(res?.d?.Reqid);
        dispatch(setModalState({type: 'topup', show: false}));
        resetStates();
        InteractionManager.runAfterInteractions(() => {
          setTimeout(() => {
            dispatch(setModalState({type: 'topupsuccessModal', show: true}));
          }, 200);
        });
      }
    } catch (e) {
      resetStates();
      InteractionManager.runAfterInteractions(() => {
        dispatch(setErrorModal({show: true, message: e?.message}));
      });
    } finally {
      setLoading(false);
    }
  };
  const handleCloseModal = type => {
    resetStates();
    dispatch(setModalState({type: type, show: false}));
  };
  const scrollToTop = () => {
    if (scrollViewRef.current) {
      scrollViewRef.current.scrollToOffset({offset: 0, animated: true});
    }
  };

  const scrollToEnd = () => {
    if (scrollViewRef?.current && data?.length > 0) {
      scrollViewRef?.current?.scrollToEnd({animated: true});
    }
  };
  return {
    states: {
      data,
      topupreqModal,
      topupsuccessModal,
      apiData,
      loading,
      topupLoading,
      billId,
      balances,
      scrollViewRef,
    },
    functions: {
      handleTopUpRequest,
      handleCloseModal,
      setterForApiData,
      copyToClipboard,
      scrollToTop,
      scrollToEnd,
    },
  };
};

export default useTopUpRequestViewModel;
