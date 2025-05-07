/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react-native/no-inline-styles */
// InactivityHandler.js
import React, {useEffect, useRef} from 'react';
import {View, PanResponder, AppState, Platform} from 'react-native';
import {post} from '../../../api';
import endpoints from '../../../api/endpoints';
import {useDispatch, useSelector} from 'react-redux';
import {setUser} from '../../../redux/authSlice';
import {setErrorModal} from '../../../redux/generalSlice';

const InactivityHandler = ({children, timeout}) => {
  console.log(timeout);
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
        console.log('Error', e);
      });
      dispatch(setUser(null));
      dispatch(
        setErrorModal({message: 'Application Session Expired', show: true}),
      );
    }
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: gestureState => {
        if (Platform.OS === 'android') {
          return (
            Math.abs(gestureState.dx) > 10 || Math.abs(gestureState.dy) > 10
          );
        }
        resetTimer();
        return false;
      },
      onStartShouldSetPanResponder: () => false,
      onPanResponderGrant: resetTimer,
      onPanResponderMove: resetTimer,
      onPanResponderRelease: resetTimer,
    }),
  ).current;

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
    <View
      pointerEvents="box-none"
      style={{flex: 1}}
      {...panResponder.panHandlers}>
      {children}
    </View>
  );
};

export default InactivityHandler;
