export const getOEELayer2 = () => {
  // console.log("GET OEE LAYER 2");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-20T17:45:49",
    GUID: "66785D37-A05C-4288-9067-C1750BFB6CDD",
    data: [
      {
        lineName: "Blade Pack Line #1",
        oee: "97",
        oeeValueStatus: "0",
        aValue: "100",
        aValueStatus: "0",
        pValue: "97",
        pValueStatus: "0",
        qValue: "100",
        qValueStatus: "0",
      },
      {
        lineName: "Blade Pack Line #2",
        oee: "82",
        oeeValueStatus: "1",
        aValue: "97",
        aValueStatus: "0",
        pValue: "93",
        pValueStatus: "0",
        qValue: "91",
        qValueStatus: "1",
      },
      {
        lineName: "Pepper Line #1",
        oee: "80",
        oeeValueStatus: "1",
        aValue: "97",
        aValueStatus: "0",
        pValue: "91",
        pValueStatus: "1",
        qValue: "91",
        qValueStatus: "1",
      },
      {
        lineName: "Pepper Line #2",
        oee: "92",
        oeeValueStatus: "1",
        aValue: "98",
        aValueStatus: "0",
        pValue: "95",
        pValueStatus: "0",
        qValue: "99",
        qValueStatus: "0",
      },
      {
        lineName: "Salt Line #04",
        oee: "93",
        oeeValueStatus: "1",
        aValue: "100",
        aValueStatus: "0",
        pValue: "95",
        pValueStatus: "0",
        qValue: "98",
        qValueStatus: "0",
      },
      // {
      //   lineName: "Salt Line #05",
      //   oee: "81",
      //   oeeValueStatus: "1",
      //   aValue: "95",
      //   aValueStatus: "1",
      //   pValue: "92",
      //   pValueStatus: "1",
      //   qValue: "93",
      //   qValueStatus: "1"
      // },
      // {
      //   lineName: "Salt Line #1",
      //   oee: "89",
      //   oeeValueStatus: "1",
      //   aValue: "100",
      //   aValueStatus: "0",
      //   pValue: "91",
      //   pValueStatus: "1",
      //   qValue: "98",
      //   qValueStatus: "0"
      // },
      // {
      //   lineName: "Salt Line #2",
      //   oee: "91",
      //   oeeValueStatus: "1",
      //   aValue: "99",
      //   aValueStatus: "0",
      //   pValue: "94",
      //   pValueStatus: "0",
      //   qValue: "98",
      //   qValueStatus: "0"
      // },
      // {
      //   lineName: "Salt Line #3",
      //   oee: "93",
      //   oeeValueStatus: "1",
      //   aValue: "97",
      //   aValueStatus: "0",
      //   pValue: "99",
      //   pValueStatus: "0",
      //   qValue: "97",
      //   qValueStatus: "0"
      // },
      // {
      //   lineName: "A-Team #1",
      //   oee: "87",
      //   oeeValueStatus: "1",
      //   aValue: "94",
      //   aValueStatus: "1",
      //   pValue: "98",
      //   pValueStatus: "0",
      //   qValue: "94",
      //   qValueStatus: "1"
      // },
      // {
      //   lineName: "A-Team #2",
      //   oee: "87",
      //   oeeValueStatus: "1",
      //   aValue: "93",
      //   aValueStatus: "1",
      //   pValue: "96",
      //   pValueStatus: "0",
      //   qValue: "98",
      //   qValueStatus: "0"
      // },
      // {
      //   lineName: "Baracus #1",
      //   oee: "89",
      //   oeeValueStatus: "1",
      //   aValue: "98",
      //   aValueStatus: "0",
      //   pValue: "92",
      //   pValueStatus: "1",
      //   qValue: "99",
      //   qValueStatus: "0"
      // },
      // {
      //   lineName: "Baracus #2",
      //   oee: "80",
      //   oeeValueStatus: "1",
      //   aValue: "94",
      //   aValueStatus: "1",
      //   pValue: "94",
      //   pValueStatus: "0",
      //   qValue: "91",
      //   qValueStatus: "1"
      // },
      // {
      //   lineName: "Baracus #3",
      //   oee: "89",
      //   oeeValueStatus: "1",
      //   aValue: "95",
      //   aValueStatus: "1",
      //   pValue: "95",
      //   pValueStatus: "0",
      //   qValue: "99",
      //   qValueStatus: "0"
      // },
      // {
      //   lineName: "Chimera Line #1",
      //   oee: "88",
      //   oeeValueStatus: "1",
      //   aValue: "99",
      //   aValueStatus: "0",
      //   pValue: "95",
      //   pValueStatus: "0",
      //   qValue: "94",
      //   qValueStatus: "1"
      // },
      // {
      //   lineName: "Chimera Line #2",
      //   oee: "82",
      //   oeeValueStatus: "1",
      //   aValue: "93",
      //   aValueStatus: "1",
      //   pValue: "93",
      //   pValueStatus: "0",
      //   qValue: "95",
      //   qValueStatus: "1"
      // },
      // {
      //   lineName: "BT 1000 #1",
      //   oee: "91",
      //   oeeValueStatus: "1",
      //   aValue: "98",
      //   aValueStatus: "0",
      //   pValue: "95",
      //   pValueStatus: "0",
      //   qValue: "98",
      //   qValueStatus: "0"
      // },
      // {
      //   lineName: "BT 1000 #2",
      //   oee: "84",
      //   oeeValueStatus: "1",
      //   aValue: "95",
      //   aValueStatus: "1",
      //   pValue: "92",
      //   pValueStatus: "1",
      //   qValue: "96",
      //   qValueStatus: "1"
      // },
      // {
      //   lineName: "BT 3000 #1",
      //   oee: "95",
      //   oeeValueStatus: "1",
      //   aValue: "100",
      //   aValueStatus: "0",
      //   pValue: "97",
      //   pValueStatus: "0",
      //   qValue: "98",
      //   qValueStatus: "0"
      // },
      // {
      //   lineName: "BT 3000 #2",
      //   oee: "83",
      //   oeeValueStatus: "1",
      //   aValue: "98",
      //   aValueStatus: "0",
      //   pValue: "90",
      //   pValueStatus: "1",
      //   qValue: "94",
      //   qValueStatus: "1"
      // },
      // {
      //   lineName: "Neo MLU #1",
      //   oee: "90",
      //   oeeValueStatus: "1",
      //   aValue: "98",
      //   aValueStatus: "0",
      //   pValue: "92",
      //   pValueStatus: "1",
      //   qValue: "100",
      //   qValueStatus: "0"
      // }
      // {
      //   lineName: "Neo MLU #2",
      //   oee: "90",
      //   oeeValueStatus: "1",
      //   aValue: "100",
      //   aValueStatus: "0",
      //   pValue: "94",
      //   pValueStatus: "0",
      //   qValue: "96",
      //   qValueStatus: "1"
      // },
      // {
      //   lineName: "Neo MLU #3",
      //   oee: "82",
      //   oeeValueStatus: "1",
      //   aValue: "99",
      //   aValueStatus: "0",
      //   pValue: "91",
      //   pValueStatus: "1",
      //   qValue: "91",
      //   qValueStatus: "1"
      // },
      // {
      //   lineName: "Shaver #1",
      //   oee: "81",
      //   oeeValueStatus: "1",
      //   aValue: "97",
      //   aValueStatus: "0",
      //   pValue: "92",
      //   pValueStatus: "1",
      //   qValue: "91",
      //   qValueStatus: "1"
      // },
      // {
      //   lineName: "Shaver #2",
      //   oee: "100",
      //   oeeValueStatus: "0",
      //   aValue: "100",
      //   aValueStatus: "0",
      //   pValue: "100",
      //   pValueStatus: "0",
      //   qValue: "100",
      //   qValueStatus: "0"
      // },
      // {
      //   lineName: "Shaver #3",
      //   oee: "88",
      //   oeeValueStatus: "1",
      //   aValue: "98",
      //   aValueStatus: "0",
      //   pValue: "91",
      //   pValueStatus: "1",
      //   qValue: "99",
      //   qValueStatus: "0"
      // }
    ],
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
