export const getInventoryLayer2 = () => {
  // console.log("GET INVENTORY L2");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-03T15:16:17",
    GUID: "7A3BB7B3-AEE9-401A-9298-D3A7D9BF696C",
    data: [
      {
        year: "2020",
        timeUnitValue: "26",
        target: "74000",
        actual: "69488"
      },
      {
        year: "2020",
        timeUnitValue: "25",
        target: "74000",
        actual: "66782"
      },
      {
        year: "2020",
        timeUnitValue: "24",
        target: "74000",
        actual: "72802"
      },
      {
        year: "2020",
        timeUnitValue: "23",
        target: "74000",
        actual: "68127"
      },
      {
        year: "2020",
        timeUnitValue: "22",
        target: "74000",
        actual: "73429"
      },
      {
        year: "2020",
        timeUnitValue: "21",
        target: "74000",
        actual: "66881"
      },
      {
        year: "2020",
        timeUnitValue: "20",
        target: "74000",
        actual: "67358"
      },
      {
        year: "2020",
        timeUnitValue: "19",
        target: "74000",
        actual: "66319"
      },
      {
        year: "2020",
        timeUnitValue: "18",
        target: "74000",
        actual: "66702"
      },
      {
        year: "2020",
        timeUnitValue: "17",
        target: "74000",
        actual: "69968"
      },
      {
        year: "2020",
        timeUnitValue: "16",
        target: "74000",
        actual: "65169"
      },
      {
        year: "2020",
        timeUnitValue: "15",
        target: "74000",
        actual: "68808"
      }
    ]
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
