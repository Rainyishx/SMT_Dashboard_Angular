export const getUtilizationLayer2 = () => {
  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-20T17:27:13",
    GUID: "03F80A45-9733-480E-8F70-68A5B6BFF7BE",
    // data: {
    //   machineName: "Engel 160T 1K #1",
    //   utilizations: [
    //     {
    //       fromTime: "2019-07-20T17:27:13",
    //       toTime: "2019-12-20T17:27:13",
    //       valueStatus: "0"
    //     },
    //     {
    //       fromTime: "2019-12-20T17:27:13",
    //       toTime: "2020-04-20T17:27:13",
    //       valueStatus: "0"
    //     },
    //     {
    //       fromTime: "2020-04-20T17:27:13",
    //       toTime: "2020-07-20T17:27:13",
    //       valueStatus: "0"
    //     }
    //   ]
    // }
    data: [
      {
        machineName: "Engel 160T 1K #1",
        utilizationPercent: "30.1",
        utilizations: [
          {
            fromTime: "2019-07-20T17:27:13",
            toTime: "2019-12-20T17:27:13",
            valueStatus: "0"
          },
          {
            fromTime: "2019-12-20T17:27:13",
            toTime: "2020-04-20T17:27:13",
            valueStatus: "1"
          },
          {
            fromTime: "2020-04-20T17:27:13",
            toTime: "2020-06-20T17:27:13",
            valueStatus: "0"
          }
        ]
      },
      {
        machineName: "Engel 160T 1K #2",
        utilizationPercent: "44.1",
        utilizations: [
          {
            fromTime: "2019-07-20T17:27:13",
            toTime: "2019-12-20T17:27:13",
            valueStatus: "1"
          },
          {
            fromTime: "2019-12-20T17:27:13",
            toTime: "2020-01-20T17:27:13",
            valueStatus: "0"
          },
          {
            fromTime: "2020-01-20T17:27:13",
            toTime: "2020-03-20T17:27:13",
            valueStatus: "1"
          },
          {
            fromTime: "2020-03-20T17:27:13",
            toTime: "2020-07-20T17:27:13",
            valueStatus: "0"
          }
        ]
      },
      {
        machineName: "Engel 160T 1K #3",
        utilizationPercent: "55.1",
        utilizations: [
          {
            fromTime: "2019-07-20T17:27:13",
            toTime: "2019-12-20T17:27:13",
            valueStatus: "1"
          },
          {
            fromTime: "2019-12-20T17:27:13",
            toTime: "2020-01-20T17:27:13",
            valueStatus: "0"
          },
          {
            fromTime: "2020-01-20T17:27:13",
            toTime: "2020-03-20T17:27:13",
            valueStatus: "1"
          },
          {
            fromTime: "2020-03-20T17:27:13",
            toTime: "2020-07-20T17:27:13",
            valueStatus: "0"
          }
        ]
      }
    ]
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
