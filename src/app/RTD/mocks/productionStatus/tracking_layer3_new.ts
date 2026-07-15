export const getTrackingLayer3 = () => {
  // console.log("GET TRACKING LAYER 3");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-20T17:33:29",
    GUID: "5BE1F2F0-985E-45D9-AEC4-A36D6DA387B0",
    data: [
      {
        lineName: "Model1",
        plan: "85",
        actual: "100",
        planActualValueStatus: "0",
        progress: "100",
        progressValueStatus: "1",
      },
      {
        lineName: "Model2",
        plan: "150",
        actual: "50",
        planActualValueStatus: "1",
        progress: "33.333",
        progressValueStatus: "1",
      },
      {
        lineName: "Model2",
        plan: "1500",
        actual: "500",
        planActualValueStatus: "1",
        progress: "33.333",
        progressValueStatus: "1",
      },
      {
        lineName: "Model2",
        plan: "1000",
        actual: "50",
        planActualValueStatus: "1",
        progress: "5",
        progressValueStatus: "1",
      },
      {
        lineName: "Model2",
        plan: "150",
        actual: "50",
        planActualValueStatus: "1",
        progress: "33.333",
        progressValueStatus: "1",
      },
      {
        lineName: "Model2",
        plan: "150",
        actual: "50",
        planActualValueStatus: "1",
        progress: "33.333",
        progressValueStatus: "1",
      },
      {
        lineName: "Model2",
        plan: "150",
        actual: "50",
        planActualValueStatus: "1",
        progress: "33.333",
        progressValueStatus: "1",
      },
      {
        lineName: "Model2",
        plan: "150",
        actual: "50",
        planActualValueStatus: "1",
        progress: "33.333",
        progressValueStatus: "1",
      },
      {
        lineName: "Model2",
        plan: "150",
        actual: "50",
        planActualValueStatus: "1",
        progress: "33.333",
        progressValueStatus: "1",
      },
      {
        lineName: "Model2",
        plan: "150",
        actual: "50",
        planActualValueStatus: "1",
        progress: "33.333",
        progressValueStatus: "1",
      },
    ],
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};

