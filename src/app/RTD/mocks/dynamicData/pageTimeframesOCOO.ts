export const getPageTimeframesOCOO = () => {
    // console.log("GET TIMEFRAMES");

    const response = {
      statusMessage: "Successful",
      statusCode: "200",
      timeStamp: "2020-07-03T15:22:43",
      GUID: "DE7651EF-2052-4068-84FC-3B33B6047D65",
      data: [
        {
          timeFilterType: "1",
          timeFilterLength: "0",
          timeFilterDisplayName: "Current Month",
          pageId: "L1L207",
          pageName: "Management KPI - OCOO Expenses - Layer A",
          isDefault: true
        },
        {
          timeFilterType: "2",
          timeFilterLength: "12",
          timeFilterDisplayName: "Past 12 Months",
          pageId: "L1L207",
          pageName: "Management KPI - OCOO Expenses - Layer A",
          isDefault: false
        },
        {
          timeFilterType: "3",
          timeFilterLength: "6",
          timeFilterDisplayName: "Past 6 Quarters",
          pageId: "L1L207",
          pageName: "Management KPI - OCOO Expenses - Layer A",
          isDefault: false
        },
        {
          timeFilterType: "4",
          timeFilterLength: "0",
          timeFilterDisplayName: "Year to Date",
          pageId: "L1L207",
          pageName: "Management KPI - OCOO Expenses - Layer A",
          isDefault: false
        }
      ],
    };

    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve({ data: response.data });
      }, 100);
    });
  };
