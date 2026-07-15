export const getTrackingLayer1 = () => {
  // console.log("GET TRACKING LAYER 1");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-20T17:30:43",
    GUID: "A73456CE-984B-4CC5-ADDE-3B6534A7FA9F",
    data: [
      {
        locationName: "Machine Group 1 ",
        outputPlan: "1030000",
        outputActual: "1110000",
        outputUnit: "units",
        outputActualValueStatus: "1",
        MNATarget: "90",
        MNAActual: "125",
        MNAUnit: "units",
        MNAActualValueStatus: "1",
        FGTarget: "85",
        FGActual: "89",
        FGUnit: "units",
        FGActualValueStatus: "1"
      },
      {
        locationName: "Machine Group 2",
        outputPlan: "1130000",
        outputActual: "1210000",
        outputUnit: "units",
        outputActualValueStatus: "0",
        MNATarget: "190",
        MNAActual: "225",
        MNAUnit: "units",
        MNAActualValueStatus: "0",
        FGTarget: "185",
        FGActual: "289",
        FGUnit: "units",
        FGActualValueStatus: "0"
      },
      {
        locationName: "Machine Group 3",
        outputPlan: "1230000",
        outputActual: "1310000",
        outputUnit: "units",
        outputActualValueStatus: "0",
        MNATarget: "290",
        MNAActual: "325",
        MNAUnit: "units",
        MNAActualValueStatus: "0",
        FGTarget: "385",
        FGActual: "389",
        FGUnit: "units",
        FGActualValueStatus: "0"
      },
      {
        locationName: "Machine Group 1 ",
        outputPlan: "1030000",
        outputActual: "1110000",
        outputUnit: "units",
        outputActualValueStatus: "0",
        MNATarget: "90",
        MNAActual: "125",
        MNAUnit: "units",
        MNAActualValueStatus: "0",
        FGTarget: "85",
        FGActual: "89",
        FGUnit: "units",
        FGActualValueStatus: "0"
      },
      {
        locationName: "Machine Group 2",
        outputPlan: "1130000",
        outputActual: "1210000",
        outputUnit: "units",
        outputActualValueStatus: "0",
        MNATarget: "190",
        MNAActual: "225",
        MNAUnit: "units",
        MNAActualValueStatus: "0",
        FGTarget: "185",
        FGActual: "289",
        FGUnit: "units",
        FGActualValueStatus: "0"
      },
      {
        locationName: "Machine Group 3",
        outputPlan: "1230000",
        outputActual: "1310000",
        outputUnit: "units",
        outputActualValueStatus: "0",
        MNATarget: "290",
        MNAActual: "325",
        MNAUnit: "units",
        MNAActualValueStatus: "0",
        FGTarget: "385",
        FGActual: "389",
        FGUnit: "units",
        FGActualValueStatus: "0"
      },
      {
        locationName: "Machine Group 1 ",
        outputPlan: "1030000",
        outputActual: "1110000",
        outputUnit: "units",
        outputActualValueStatus: "0",
        MNATarget: "90",
        MNAActual: "125",
        MNAUnit: "units",
        MNAActualValueStatus: "0",
        FGTarget: "85",
        FGActual: "89",
        FGUnit: "units",
        FGActualValueStatus: "0"
      },
      {
        locationName: "Machine Group 2",
        outputPlan: "1130000",
        outputActual: "1210000",
        outputUnit: "units",
        outputActualValueStatus: "0",
        MNATarget: "190",
        MNAActual: "225",
        MNAUnit: "units",
        MNAActualValueStatus: "0",
        FGTarget: "185",
        FGActual: "289",
        FGUnit: "units",
        FGActualValueStatus: "0"
      },
      {
        locationName: "Machine Group 3",
        outputPlan: "1230000",
        outputActual: "1310000",
        outputUnit: "units",
        outputActualValueStatus: "0",
        MNATarget: "290",
        MNAActual: "325",
        MNAUnit: "units",
        MNAActualValueStatus: "0",
        FGTarget: "385",
        FGActual: "389",
        FGUnit: "units",
        FGActualValueStatus: "0"
      },
      {
        locationName: "Machine Group 1 ",
        outputPlan: "1030000",
        outputActual: "1110000",
        outputUnit: "units",
        outputActualValueStatus: "0",
        MNATarget: "90",
        MNAActual: "125",
        MNAUnit: "units",
        MNAActualValueStatus: "0",
        FGTarget: "85",
        FGActual: "89",
        FGUnit: "units",
        FGActualValueStatus: "0"
      },
      {
        locationName: "Machine Group 2",
        outputPlan: "1130000",
        outputActual: "1210000",
        outputUnit: "units",
        outputActualValueStatus: "0",
        MNATarget: "190",
        MNAActual: "225",
        MNAUnit: "units",
        MNAActualValueStatus: "1",
        FGTarget: "185",
        FGActual: "289",
        FGUnit: "units",
        FGActualValueStatus: "0"
      },
      {
        locationName: "Machine Group 3",
        outputPlan: "1230000",
        outputActual: "1310000",
        outputUnit: "units",
        outputActualValueStatus: "0",
        MNATarget: "290",
        MNAActual: "325",
        MNAUnit: "units",
        MNAActualValueStatus: "0",
        FGTarget: "385",
        FGActual: "389",
        FGUnit: "units",
        FGActualValueStatus: "0"
      }
    ]
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
