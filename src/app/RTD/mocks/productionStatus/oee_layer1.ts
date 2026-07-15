export const getOEELayer1 = () => {
  // console.log("GET OEE LAYER 1");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-20T17:40:00",
    GUID: "FCA67305-9801-43DB-A6C0-E054E98F0DF3",
    data: [
      {
        Location: "Machine Group 1",
        oee: (Math.floor(Math.random() * 100) + 1).toString(),
        oeeValueStatus: "1",
        aValue: "96",
        aValueStatus: "1",
        pValue: "91",
        pValueStatus: "1",
        qValue: "99",
        qValueStatus: "0"
      },
      {
        Location: "Machine Group 2",
        oee: "93",
        oeeValueStatus: "1",
        aValue: "99",
        aValueStatus: "0",
        pValue: "96",
        pValueStatus: "0",
        qValue: "98",
        qValueStatus: "0"
      },
      {
        Location: "Machine Group 3",
        oee: "83",
        oeeValueStatus: "1",
        aValue: "93",
        aValueStatus: "1",
        pValue: "90",
        pValueStatus: "1",
        qValue: "99",
        qValueStatus: "0"
      }
    ]
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
