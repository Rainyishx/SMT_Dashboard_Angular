export const getDowntimeLayer2 = () => {
  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-20T17:23:14",
    GUID: "85C258B7-265A-463E-BCEA-42A561603590",
    data: [
      {
        downtimeName: "downtime name 1",
        value: "6162"
      },
      {
        downtimeName: "downtime name 2",
        value: "4533"
      },
      {
        downtimeName: "downtime name 3",
        value: "3347"
      },
      {
        downtimeName: "downtime name 4",
        value: "2731"
      },
      {
        downtimeName: "downtime name 5",
        value: "1036"
      },
      {
        downtimeName: "downtime name 6",
        value: "517"
      }
    ]
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};

