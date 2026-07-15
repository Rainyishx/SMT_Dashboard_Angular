export const  getOttrLayer2 = () => {
  // console.log("GET OTTR L2");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-03T15:14:21",
    GUID: "4098A3C1-1689-40BF-B80D-B47749A62594",
    data: [
      {
        year: "2021",
        timeUnitValue: "10",
        ottrTarget: "12",
        ottrActual: "8",
        ottrActualValueStatus: "0",
        lapTarget: "38",
        lapActual: "50",
        lapActualValueStatus: "1",
        clipTarget: "70",
        clipActual: "100",
        clipActualValueStatus: "0"
      },
      {
        year: "2021",
        timeUnitValue: "9",
        ottrTarget: "98",
        ottrActual: "99",
        ottrActualValueStatus: "0",
        lapTarget: "98",
        lapActual: "99",
        lapActualValueStatus: "1",
        clipTarget: "100",
        clipActual: "99",
        clipActualValueStatus: "0"
      },
      {
        year: "2021",
        timeUnitValue: "8",
        ottrTarget: "98",
        ottrActual: "98",
        ottrActualValueStatus: "0",
        lapTarget: "98",
        lapActual: "100",
        lapActualValueStatus: "1",
        clipTarget: "100",
        clipActual: "98",
        clipActualValueStatus: "0"
      },
      {
        year: "2021",
        timeUnitValue: "7",
        ottrTarget: "98",
        ottrActual: "98",
        ottrActualValueStatus: "0",
        lapTarget: "98",
        lapActual: "99",
        lapActualValueStatus: "1",
        clipTarget: "100",
        clipActual: "98",
        clipActualValueStatus: "0"
      },
      {
        year: "2021",
        timeUnitValue: "6",
        ottrTarget: "98",
        ottrActual: "100",
        ottrActualValueStatus: "0",
        lapTarget: "98",
        lapActual: "100",
        lapActualValueStatus: "1",
        clipTarget: "100",
        clipActual: "100",
        clipActualValueStatus: "0"
      },
      {
        year: "2021",
        timeUnitValue: "5",
        ottrTarget: "98",
        ottrActual: "98",
        ottrActualValueStatus: "0",
        lapTarget: "98",
        lapActual: "100",
        lapActualValueStatus: "1",
        clipTarget: "100",
        clipActual: "98",
        clipActualValueStatus: "0"
      },
      {
        year: "2021",
        timeUnitValue: "4",
        ottrTarget: "98",
        ottrActual: "100",
        ottrActualValueStatus: "0",
        lapTarget: "98",
        lapActual: "99",
        lapActualValueStatus: "1",
        clipTarget: "100",
        clipActual: "100",
        clipActualValueStatus: "0"
      },
      {
        year: "2021",
        timeUnitValue: "3",
        ottrTarget: "98",
        ottrActual: "100",
        ottrActualValueStatus: "0",
        lapTarget: "98",
        lapActual: "99",
        lapActualValueStatus: "1",
        clipTarget: "100",
        clipActual: "100",
        clipActualValueStatus: "0"
      },
      {
        year: "2021",
        timeUnitValue: "2",
        ottrTarget: "98",
        ottrActual: "100",
        ottrActualValueStatus: "0",
        lapTarget: "98",
        lapActual: "99",
        lapActualValueStatus: "1",
        clipTarget: "100",
        clipActual: "100",
        clipActualValueStatus: "0"
      },
      {
        year: "2021",
        timeUnitValue: "1",
        ottrTarget: "98",
        ottrActual: "100",
        ottrActualValueStatus: "0",
        lapTarget: "98",
        lapActual: "99",
        lapActualValueStatus: "1",
        clipTarget: "100",
        clipActual: "100",
        clipActualValueStatus: "0"
      },
      {
        year: "2020",
        timeUnitValue: "53",
        ottrTarget: "98",
        ottrActual: "98",
        ottrActualValueStatus: "0",
        lapTarget: "98",
        lapActual: "100",
        lapActualValueStatus: "1",
        clipTarget: "100",
        clipActual: "98",
        clipActualValueStatus: "0"
      },
      {
        year: "2020",
        timeUnitValue: "52",
        ottrTarget: "98",
        ottrActual: "100",
        ottrActualValueStatus: "0",
        lapTarget: "98",
        lapActual: "100",
        lapActualValueStatus: "1",
        clipTarget: "100",
        clipActual: "100",
        clipActualValueStatus: "0"
      }
    ]
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};

