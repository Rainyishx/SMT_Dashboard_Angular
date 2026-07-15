export const getResourceStatusLayer3 = () => {
  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-05-13T13:10:10",
    GUID: "e02a9697-ea82-490e-8dd5-ecdaa0bfd2bd",
    data: {
      MTTR: "1",
      MTBF: "18",
      valueUnit: "mins",
      utilizations: [
        {
          fromTime: "2020-05-13T13:00:00",
          toTime: "2020-05-13T13:10:10",
          valueStatus: "0",
        },
        {
          fromTime: "2020-05-13T13:10:10",
          toTime: "2020-05-13T14:00:10",
          valueStatus: "1",
        },
        // {
        //   fromTime: "2020-05-13T13:10:10",
        //   toTime: "2020-05-13T21:20:10",
        //   valueStatus: "1",
        // },
        // {
        //   fromTime: "2020-05-13T21:20:10",
        //   toTime: "2020-05-13T23:30:10",
        //   valueStatus: "0",
        // },
      ],
    },
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};

