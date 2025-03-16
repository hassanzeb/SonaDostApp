import { useCallback, useState } from "react";
import { useSelector } from "react-redux";
import endpoints from "../api/endpoints";
import { useFocusEffect } from "@react-navigation/native";
import { get } from "../api";
import { CLIENT } from "../../config";

const useNotificationsViewModel = ({navigation}) => {
  const {user} = useSelector(state => state.auth);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const getNotificationDetails = async() => {
    let apiData = {
  'sap-client':CLIENT,
      $filter: `CUSTCODE eq '${user?.CUSTCODE}'`,
      $format: 'json',
    };
    try {
      setLoading(true);
      const res = await get(endpoints.notification.getNotif, apiData);
      if (res?.d?.results?.length > 0) {
        let temp = res?.d?.results?.map(item => ({
          ...item,
          to: routeMapping[item?.TILECODE],
        }));
        setData(temp);
      }
    } catch (e) {
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  }
   useFocusEffect(
      useCallback(() => {
        getNotificationDetails();
      }, []),
    );
  
  const routeMapping = {
    "n1": "NewOrders",
    "n2": "InvoiceNotification",
    "n3": "CancelledOrder",
    "n4": "InvoiceCancellation",
    "n5": "FiNotification",
    "n6": "FICancellations",
    "n7": "OtherNotifications",
  };
  const onPressMenu = route => navigation.navigate(route);
  
  return {
    states: {
      data, loading,
    },
    functions: {
      onPressMenu,
    },
  };
};

export default useNotificationsViewModel;
