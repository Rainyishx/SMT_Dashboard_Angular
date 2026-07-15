export const getCppmLayer2 = () => {
  // console.log("GET CPPM L2");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-03T15:22:43",
    GUID: "DE7651EF-2052-4068-84FC-3B33B6047D65",
    data: [
      {
        year: "2020",
        timeUnitValue: "26",
        target: "2000",
        actual: "1142",
        actualValueStatus: "1"
      },
      {
        year: "2020",
        timeUnitValue: "25",
        target: "1700",
        actual: "1489",
        actualValueStatus: "0"
      },
      {
        year: "2020",
        timeUnitValue: "24",
        target: "2000",
        actual: "1597",
        actualValueStatus: "0"
      },
      {
        year: "2020",
        timeUnitValue: "23",
        target: "1000",
        actual: "1389",
        actualValueStatus: "0"
      },
      {
        year: "2020",
        timeUnitValue: "22",
        target: "2000",
        actual: "1023",
        actualValueStatus: "0"
      },
      {
        year: "2020",
        timeUnitValue: "21",
        target: "2000",
        actual: "1687",
        actualValueStatus: "0"
      },
      {
        year: "2020",
        timeUnitValue: "20",
        target: "2000",
        actual: "1229",
        actualValueStatus: "0"
      },
      {
        year: "2020",
        timeUnitValue: "19",
        target: "2000",
        actual: "1666",
        actualValueStatus: "1"
      },
      {
        year: "2020",
        timeUnitValue: "18",
        target: "2000",
        actual: "1925",
        actualValueStatus: "1"
      },
      {
        year: "2020",
        timeUnitValue: "17",
        target: "2000",
        actual: "1917",
        actualValueStatus: "0"
      },
      {
        year: "2020",
        timeUnitValue: "16",
        target: "2000",
        actual: "1909",
        actualValueStatus: "0"
      },
      {
        year: "2020",
        timeUnitValue: "15",
        target: "2000",
        actual: "1789",
        actualValueStatus: "1"
      }
    ]
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};

