export const getWasteLayer1 = () => {
  // machineUtilizations no longer required
  // backend has not removed this
  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-05-13T13:10:10",
    GUID: "e02a9697-ea82-490e-8dd5-ecdaa0bfd2bd",
    data: {
      consumptionTarget: "80",
      consumptionActual: "90",
      consumptionValueStatus: "1",
      generalWasteTarget: "100",
      generalWasteActual: "80",
      generalWasteValueStatus: "0",
      b3WasteTarget: "80",
      b3WasteActual: "90",
      b3WasteValueStatus: "1",
      machineUtilizations: [
        {
          machineName: "machine 1",
          valueStatus: "1",
        },
        {
          machineName: "machine 2",
          valueStatus: "0",
        },
      ],
    },
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
