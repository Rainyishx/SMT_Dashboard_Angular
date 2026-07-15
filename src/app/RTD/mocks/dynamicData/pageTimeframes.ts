export const getPageTimeframes = () => {
  // console.log("GET TIMEFRAMES");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-03T15:22:43",
    GUID: "DE7651EF-2052-4068-84FC-3B33B6047D65",
    data: [
      {
        timeFilterType: "week",
        timeFilterLength: "12",
        timeFilterDisplayName: "Past 12 Weeks",
      },
      {
        timeFilterType: "month",
        timeFilterLength: "10",
        timeFilterDisplayName: "Past 10 Months",
      },
      {
        timeFilterType: "quarter",
        timeFilterLength: "6",
        timeFilterDisplayName: "Past 6 Quarters",
      },
      {
        timeFilterType: "year",
        timeFilterLength: "2",
        timeFilterDisplayName: "Past 2 Years",
      },
    ],
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
