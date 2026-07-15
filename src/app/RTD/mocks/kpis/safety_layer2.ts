export const  getSafetyLayer2 = () => {
  // console.log("GET SAFETY L2");
  // Test with yearly data

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-03T15:14:40",
    GUID: "619AA4A5-F33A-4548-BFAD-08B4DB8192AF",
    data: [
      {
        year: "2020",
        target: "3",
        actual: "1"
      },
      {
        year: "2019",
        target: "3",
        actual: "0"
      },
      {
        year: "2018",
        target: "3",
        actual: "1"
      },
      {
        year: "2017",
        target: "3",
        actual: "0"
      },
      {
        year: "2016",
        target: "3",
        actual: "2"
      },
      {
        year: "2015",
        target: "3",
        actual: "0"
      },
      {
        year: "2014",
        target: "3",
        actual: "2"
      }
    ]
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
