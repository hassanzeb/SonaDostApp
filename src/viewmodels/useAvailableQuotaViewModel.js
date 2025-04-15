import { fonts } from "../assets/fonts";
import { COLORS } from "../theme/colors";

const useAvailableQuotaViewModel = () => {


  
    const data = {
      dealer: {
        name: "Tariq Enterprises",
        id: "1006635",
        location: "45-B, Industrial Area, Multan",
      },
      quota: {
        total: 1000,
        available: 580,
      },
      products: [
        { id: 1, name: "Sona Urea", allocated: 300, remaining: 50 },
        { id: 2, name: "Sona DAP", allocated: 200, remaining: 50 },
        { id: 3, name: "Sona Boron", allocated: 100, remaining: 30 },
        { id: 4, name: "Sona SOP", allocated: 100, remaining: 20 },
        { id: 5, name: "Sona MOP", allocated: 100, remaining: 70 },
        { id: 6, name: "Sona Zinc", allocated: 200, remaining: 35 },
        { id: 7, name: "Sona MOP", allocated: 100, remaining: 70 },
        { id: 8, name: "Sona Zinc", allocated: 200, remaining: 35 },
      ],
    };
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
  