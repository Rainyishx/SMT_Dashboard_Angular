export const getResourceOEELayer2 = () => {
  // console.log("GET RESOURCE OEE LAYER 2");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-20T17:16:09",
    GUID: "69D11F45-7D18-4E60-A879-E752765DF260",
    data: {
      lineName: "Engel 160T 1K #1",
      oee: "86",
      oeeValueStatus: "1",
      aValue: "93",
      aValueStatus: "1",
      pValue: "95",
      pValueStatus: "0",
      qValue: "97",
      qValueStatus: "0",
    },
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};

