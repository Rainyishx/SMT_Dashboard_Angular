export const getFpyLayer2 = () => {
  // Assume "weekly" params
  // console.log("GET FPY L2");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-03T15:20:48",
    GUID: "EE536CDF-0C47-417B-AB57-AB935E950630",
    data: [
      {
        year: "2020",
        timeUnitValue: "26",
        target: "97",
        actual: "100"
      },
      {
        year: "2020",
        timeUnitValue: "25",
        target: "97",
        actual: "99"
      },
      {
        year: "2020",
        timeUnitValue: "24",
        target: "97",
        actual: "100"
      },
      {
        year: "2020",
        timeUnitValue: "23",
        target: "97",
        actual: "97"
      },
      {
        year: "2020",
        timeUnitValue: "22",
        target: "97",
        actual: "96"
      },
      {
        year: "2020",
        timeUnitValue: "21",
        target: "97",
        actual: "98"
      },
      {
        year: "2020",
        timeUnitValue: "20",
        target: "97",
        actual: "96"
      },
      {
        year: "2020",
        timeUnitValue: "19",
        target: "97",
        actual: "97"
      },
      {
        year: "2020",
        timeUnitValue: "18",
        target: "97",
        actual: "100"
      },
      {
        year: "2020",
        timeUnitValue: "17",
        target: "97",
        actual: "97"
      },
      {
        year: "2020",
        timeUnitValue: "16",
        target: "97",
        actual: "99"
      },
      {
        year: "2020",
        timeUnitValue: "15",
        target: "97",
        actual: "99"
      }
    ]
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
