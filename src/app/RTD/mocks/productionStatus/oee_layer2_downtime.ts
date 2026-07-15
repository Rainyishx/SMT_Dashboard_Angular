export const getOEELayer2Downtime = () => {
  // console.log("GET OEE DOWNTIME LAYER 2");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-20T17:45:49",
    GUID: "66785D37-A05C-4288-9067-C1750BFB6CDD",
    data: [
      { downtimeName: "downtime name 1", value: "85" },
      {
        downtimeName: "downtime name 2",
        value: "80",
      },
      {
        downtimeName: "downtime name 3",
        value: "20",
      },
      {
        downtimeName: "downtime name 4",
        value: "15",
      },
      {
        downtimeName: "downtime name name name name mnsdnsjdn 5",
        value: "15",
      },
      {
        downtimeName: "downtime name 6",
        value: "15",
      },
      {
        downtimeName: "downtime name 7",
        value: "15",
      },
    ],
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
