export const  getOutputLayer2 = () => {
  // console.log("GET OUTPUT L2");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-03T15:15:07",
    GUID: "1CBC271E-C3F7-4450-840A-D3CA6B733F21",
    data: [
      {
        year: "2020",
        timeUnitValue: "10",
        target: "102400",
        actual: "93873",
      },
      {
        year: "2020",
        timeUnitValue: "25",
        target: "134163",
        actual: "115643",
      },
      {
        year: "2020",
        timeUnitValue: "24",
        target: "161201",
        actual: "148032",
      },
      {
        year: "2020",
        timeUnitValue: "23",
        target: "142406",
        actual: "139024",
      },
      {
        year: "2020",
        timeUnitValue: "22",
        target: "150733",
        actual: "131531",
      },
      {
        year: "2020",
        timeUnitValue: "21",
        target: "171070",
        actual: "156043",
      },
      {
        year: "2020",
        timeUnitValue: "20",
        target: "165331",
        actual: "156496",
      },
      {
        year: "2020",
        timeUnitValue: "19",
        target: "161981",
        actual: "145481",
      },
      {
        year: "2020",
        timeUnitValue: "18",
        target: "155450",
        actual: "154265",
      },
      {
        year: "2020",
        timeUnitValue: "17",
        target: "133702",
        actual: "119122",
      },
      {
        year: "2020",
        timeUnitValue: "16",
        target: "169157",
        actual: "157991",
      },
      {
        year: "2020",
        timeUnitValue: "5",
        target: "168259",
        actual: "148906",
      },
    ],
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
