import React, {useEffect, useRef} from 'react';
import {View, AppState} from 'react-native';
import {post} from '../../../api';
import endpoints from '../../../api/endpoints';
import {useDispatch, useSelector} from 'react-redux';
import {setSavedData, setUser} from '../../../redux/authSlice';
import {setErrorModal} from '../../../redux/generalSlice';

const InactivityHandler = ({children, timeout}) => {
  const dispatch = useDispatch();
  const {user} = useSelector(state => state.auth);
  const timeoutRef = useRef(null);
  const lastBackgroundTimeRef = useRef(null);

  const resetTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      logout();
    }, timeout);
  };

  const logout = () => {
    if (user?.type === 'SALES') {
      post(endpoints.account.logout, {ID: user?.PNO}).catch(e => {
        console.log('Logout Error', e);
      });
      dispatch(setUser(null));
      dispatch(setSavedData(null));
      dispatch(
        setErrorModal({message: 'Application Session Expired', show: true}),
      );
    }
  };

  useEffect(() => {
    resetTimer();
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'background') {
        lastBackgroundTimeRef.current = Date.now();
      }
      if (state === 'active') {
        const now = Date.now();
        if (
          lastBackgroundTimeRef.current &&
          now - lastBackgroundTimeRef.current > timeout
        ) {
          logout();
        }
      }
    });

    return () => {
      clearTimeout(timeoutRef.current);
      subscription.remove();
    };
  }, []);

  return (
    <View style={{flex: 1}} onTouchStart={resetTimer}>
      {children}
    </View>
  );
};

export default InactivityHandler;
