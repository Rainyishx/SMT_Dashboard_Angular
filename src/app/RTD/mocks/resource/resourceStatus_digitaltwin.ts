export const getResourceStatusLayer1 = () => {
  // Comment/uncomment to test different BGs
  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-05-13T13:10:10",
    GUID: "e02a9697-ea82-490e-8dd5-ecdaa0bfd2bd",
    // Mother & Child Care
    data: [
      {
        locationName: "Lot1",
        operatingPercentage: "10%",
        valueStatus: "0",
        labelCoordX: "30.8",
        labelCoordY: "54.8",
        areaX1: "29.78",
        areaY1: "2.31",
        areaX2: "49.0",
        areaY2: "51.2"
      },
      {
        locationName: "Lot2",
        operatingPercentage: "20%",
        valueStatus: "1",
        labelCoordX: "50.6",
        labelCoordY: "54.8",
        areaX1: "49.29",
        areaY1: "2.31",
        areaX2: "63.8",
        areaY2: "51.2"
      },
      {
        locationName: "Lot3",
        operatingPercentage: "30%",
        valueStatus: "1",
        labelCoordX: "66.5",
        labelCoordY: "54.8",
        areaX1: "64.31",
        areaY1: "2.31",
        areaX2: "77.5",
        areaY2: "51.2"
      },
      {
        locationName: "Lot10",
        operatingPercentage: "30%",
        valueStatus: "1",
        labelCoordX: "77",
        labelCoordY: "97.2",
        areaX1: "81.44",
        areaY1: "56.48",
        areaX2: "99",
        areaY2: "97.8"
      },
      {
        locationName: "Lot11",
        operatingPercentage: "30%",
        valueStatus: "1",
        labelCoordX: "3.2",
        labelCoordY: "54.8",
        areaX1: "2.64",
        areaY1: "2.31",
        areaX2: "24.2",
        areaY2: "51.2"
      }
    ]
    // Garment Care
    // data: [
    //   {
    //     locationName: "Die Cast",
    //     operatingPercentage: "10%",
    //     valueStatus: "0",
    //     labelCoordX: "83.6",
    //     labelCoordY: "37.6",
    //     areaX1: "2.2",
    //     areaY1: "8.11",
    //     areaX2: "27",
    //     areaY2: "96.8"
    //   },
    //   {
    //     locationName: "B1",
    //     operatingPercentage: "20%",
    //     valueStatus: "1",
    //     labelCoordX: "51.6",
    //     labelCoordY: "37.6",
    //     areaX1: "37.46",
    //     areaY1: "55.5",
    //     areaX2: "94.9",
    //     areaY2: "96.8"
    //   },
    //   {
    //     locationName: "B2",
    //     operatingPercentage: "30%",
    //     valueStatus: "1",
    //     labelCoordX: "92.9",
    //     labelCoordY: "93.6",
    //     areaX1: "37.46",
    //     areaY1: "4.5",
    //     areaX2: "94.9",
    //     areaY2: "55.5"
    //   }
    // ]
    // Male Grooming
    // data: [
    //   {
    //     locationName: "B3",
    //     operatingPercentage: "10%",
    //     valueStatus: "0",
    //     labelCoordX: "27.8",
    //     labelCoordY: "78.0",
    //     areaX1: "2.2",
    //     areaY1: "8.11",
    //     areaX2: "27",
    //     areaY2: "96.8"
    //   },
    //   {
    //     locationName: "Sub Assy",
    //     operatingPercentage: "20%",
    //     valueStatus: "1",
    //     labelCoordX: "95.9",
    //     labelCoordY: "91.5",
    //     areaX1: "37.46",
    //     areaY1: "55.5",
    //     areaX2: "94.9",
    //     areaY2: "96.8"
    //   },
    //   {
    //     locationName: "Main Assy",
    //     operatingPercentage: "30%",
    //     valueStatus: "1",
    //     labelCoordX: "95.9",
    //     labelCoordY: "50.6",
    //     areaX1: "37.46",
    //     areaY1: "4.5",
    //     areaX2: "94.9",
    //     areaY2: "55.5"
    //   }
    // ]
    // Oral Health Care
    // data: [
    //   {
    //     locationName: "Main Assy",
    //     operatingPercentage: "10%",
    //     valueStatus: "0",
    //     labelCoordX: "15",
    //     labelCoordY: "89.7",
    //     areaX1: "2.2",
    //     areaY1: "8.11",
    //     areaX2: "27",
    //     areaY2: "96.8"
    //   }
    // ]
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
