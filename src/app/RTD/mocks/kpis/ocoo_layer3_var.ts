
export const  getOcooLayer3var = () => {
    // console.log("GET CPPM L3");

    const response = {
      statusMessage: "Successful",
      statusCode: "200",
      timeStamp: "2020-07-03T15:23:22",
      GUID: "0C63DD2B-3D4D-44A5-B962-847A78913CE4",
      data: [
          {
            timeUnitValue: "W35",
            expenseVariableDataObjects: [
              {
                expenseVariableType: "rm",
                budget: 100,
                actual: 120,
                actualColorCode: "#FFFFFF"
              }
            ]
          },
          {
            timeUnitValue: "W36",
            expenseVariableDataObjects: [
              {
                expenseVariableType: "rm",
                budget: 100,
                actual: 120,
                actualColorCode: "#FFFFFF"
              }
            ]
          },
          {
            timeUnitValue: "W37",
            expenseVariableDataObjects: [
              {
                expenseVariableType: "rm",
                budget: 100,
                actual: 120,
                actualColorCode: "#FFFFFF"
              }
            ]
          },
          {
            timeUnitValue: "W38",
            expenseVariableDataObjects: [
              {
                expenseVariableType: "rm",
                budget: 100,
                actual: 120,
                actualColorCode: "#FFFFFF"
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

