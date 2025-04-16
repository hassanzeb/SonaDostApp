import { useCallback, useState } from "react";
import { fonts } from "../assets/fonts";
import { COLORS } from "../theme/colors";
import { useFocusEffect } from "@react-navigation/native";
import { get } from "../api";
import endpoints from "../api/endpoints";

const useAvailableQuotaViewModel = ({route}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const {dealerInfo} = route.params;

  const getQuotaSummary = async () => {
    try {
      setLoading(true);
      let totalAllocated = 0;
      let totalAvaiable = 0;
      let apiData = {
        $filter: `SalesDistrict eq 'GUJ'`,
        $format: 'json',
      };
      const res = await get(endpoints.quota.get, apiData);
      if (res?.d?.results?.length > 0) {
        let filteredData = res?.d?.results.filter(
          (item) => item.Customer === dealerInfo?.Customer,
        );
        const obj = {}
        filteredData?.forEach(quota => {
          totalAllocated += parseFloat(quota?.Allocated || 0);
          totalAvaiable += parseFloat(quota?.Available || 0);
          const materialKey = quota.Material;
          if (!obj[materialKey]) {
            obj[materialKey] = {
              id: materialKey,
              name: quota?.MatDesc,
              allocated: 0,
              remaining: 0,
            };
          }
          obj[materialKey].allocated += parseFloat(quota?.Allocated || '0');
          obj[materialKey].remaining += parseFloat(quota?.Available || '0');
        });
        const products = Object.values(obj);
        setData({
          dealer:{
            name: dealerInfo?.CustomerName,
            id: dealerInfo?.Customer, 
          },quota:{
            total: totalAllocated,
            available: totalAvaiable,
          },
          products
          
        });
      } else {
        setData([]);
      }
    } catch (e) {
      setData([]);
      console.log('Error', e);
    } finally {
      setLoading(false);
    }
  };

 

  useFocusEffect(
      useCallback(() => {
        getQuotaSummary();
      }, []),
    );

  
    // const data = {
    //   dealer: {
    //     name: "Tariq Enterprises",
    //     id: "1006635",
    //     location: "45-B, Industrial Area, Multan",
    //   },
    //   quota: {
    //     total: 1000,
    //     available: 580,
    //   },
    //   products: [
    //     { id: 1, name: "Sona Urea", allocated: 300, remaining: 50 },
    //     { id: 2, name: "Sona DAP", allocated: 200, remaining: 50 },
    //     { id: 3, name: "Sona Boron", allocated: 100, remaining: 30 },
    //     { id: 4, name: "Sona SOP", allocated: 100, remaining: 20 },
    //     { id: 5, name: "Sona MOP", allocated: 100, remaining: 70 },
    //     { id: 6, name: "Sona Zinc", allocated: 200, remaining: 35 },
    //     { id: 7, name: "Sona MOP", allocated: 100, remaining: 70 },
    //     { id: 8, name: "Sona Zinc", allocated: 200, remaining: 35 },
    //   ],
    // };
    const series = [
      { value: data?.quota?.total, color: COLORS.view},
    ];
    const seriesAvailable = [
      { value: data?.quota?.total, color: COLORS.appBackground },
      { value: data?.quota?.available, color: COLORS.view  },
    ];
    return {
      states: { data, series,seriesAvailable },
    };
  };
  
  export default useAvailableQuotaViewModel;
  