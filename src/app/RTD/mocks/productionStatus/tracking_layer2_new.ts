export const getTrackingLayer2 = () => {
  // console.log("GET TRACKING LAYER 2");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-20T17:33:29",
    GUID: "5BE1F2F0-985E-45D9-AEC4-A36D6DA387B0",
    data: [
      {
        dateLabel: "07-Dec",
        overallProductionUnit: "PCs",
        plan: "100",
        actual: "120",
        cumulativeOverallProductionUnit: "PCs",
        cumulativePlan: "100",
        cumulativeActual: "120",
      },
      {
        dateLabel: "08-Dec",
        overallProductionUnit: "PCs",
        plan: "150",
        actual: "120",
        cumulativeOverallProductionUnit: "PCs",
        cumulativePlan: "250",
        cumulativeActual: "240",
      },
      {
        dateLabel: "09-Dec",
        overallProductionUnit: "PCs",
        plan: "300",
        actual: "0",
        cumulativeOverallProductionUnit: "PCs",
        cumulativePlan: "550",
        cumulativeActual: "240",
      },
      {
        dateLabel: "10-Dec",
        overallProductionUnit: "PCs",
        plan: "500",
        actual: "1000",
        cumulativeOverallProductionUnit: "PCs",
        cumulativePlan: "1050",
        cumulativeActual: "1240",
      },
      {
        dateLabel: "11-Dec",
        overallProductionUnit: "PCs",
        plan: "1000",
        actual: "120",
        cumulativeOverallProductionUnit: "PCs",
        cumulativePlan: "2150",
        cumulativeActual: "1360",
      },
    ],
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
