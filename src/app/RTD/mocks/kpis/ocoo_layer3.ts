{/* new const getOcooLayer3 = () => {
    // console.log("GET OCOO L3");
  
    const response = {
      statusMessage: "Successful",
      statusCode: "200",
      timeStamp: "2020-07-03T15:23:22",
      GUID: "0C63DD2B-3D4D-44A5-B962-847A78913CE4",
      data: [

        {
            year: "2020",
            timeUnitValue: "35",
            
            productSegmentOCOOs: [
              {
                productSegment: "FA",
                target: "25",
                actual: "5" 
              },
              {
                productSegment: "OC",
                target: "25",
                actual: "11"
              },
              {
                productSegment: "REM",
                target: "7",
                actual: "1"
              }
            ]
          },
          

          {
            year: "2020",
            timeUnitValue: "36",
            
            productSegmentOCOOs: [
              {
                productSegment: "FA",
                target: "25",
                actual: "20"
              },
              {
                productSegment: "OC",
                target: "25",
                actual: "15"
              },
              {
                productSegment: "REM",
                target: "7",
                actual: "2"
              }
            ]
          },
        {
          year: "2020",
          timeUnitValue: "37",
          
          productSegmentOCOOs: [
            {
              productSegment: "FA",
              target: "25",
              actual: "19"
            },
            {
              productSegment: "OC",
              target: "25",
              actual: "15"
            },
            {
              productSegment: "REM",
              target: "7",
              actual: "3"
            }
          ]
        },
        
        {
            year: "2020",
            timeUnitValue: "38",
        
            productSegmentOCOOs: [
              {
                productSegment: "FA",
                target: "25",
                actual: "24"
              },
              {
                productSegment: "OC",
                target: "25",
                actual: "15"
              },
              {
                productSegment: "REM",
                target: "7",
                actual: "4"
              }
            ]
          },
          {
            year: "2020",
            timeUnitValue: "39",
            
            productSegmentOCOOs: [
              {
                productSegment: "FA",
                target: "25",
                actual: "25"
              },
              {
                productSegment: "OC",
                target: "25",
                actual: "25"
              },
              {
                productSegment: "REM",
                target: "7",
                actual: "7"
              }
            ]
          },
          
       
      ]
    };
  
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve({ data: response.data });
      }, 100);
    });
  };
  
export default getOcooLayer3;*/}

const getOcooLayer3 = () => {
    // console.log("GET CPPM L3");
  
    const response = {
      statusMessage: "Successful",
      statusCode: "200",
      timeStamp: "2020-07-03T15:23:22",
      GUID: "0C63DD2B-3D4D-44A5-B962-847A78913CE4",
      data: [
        {
          timeUnitValue: "W35",
          expenseFixDataObjects: [
            {
              expenseFixType: "FixedAssets",
              budget: 100,
              actual: 120,
              actualColorCode: "#DDB3FF"
            },
            {
              expenseFixType: "RmMaintenance",
              target: 300,
              actual: 200,
              actualColorCode: "#DDB3FF"
            },
            {
              expenseFixType: "OtherCost",
              target: 150,
              actual: 120,
              actualColorCode: "#DDB3FF"
            }
          ]
        },
        {
          timeUnitValue: "W36",
          expenseFixDataObjects: [
            {
              expenseFixType: "FixedAssets",
              budget: 170,
              actual: 200,
              actualColorCode: "#FFFFFF"
            },
            {
              expenseFixType: "RmMaintenance",
              budget: 350,
              actual: 300,
              actualColorCode: "#FFFFFF"
            },
            {
              expenseFixType: "OtherCost",
              target: 100,
              actual: 120,
              actualColorCode: "#FFFFFF"
            }
          ]
        },
        {
          timeUnitValue: "W37",
          expenseFixDataObjects: [
            {
              expenseFixType: "FixedAssets",
              budget: 120,
              actual: 110,

            },
            {
              expenseFixType: "RmMaintenance",
              budget: 170,
              actual: 70,

            },
            {
              expenseFixType: "OtherCost",
              target: 190,
              actual: 200,

            }
          ]
        },
        {
          timeUnitValue: "W38",
          expenseFixDataObjects: [
            {
              expenseFixType: "FixedAssets",
              budget: 180,
              actual: 200,
              actualColorCode: "#FFFFFF"
            },
            {
              expenseFixType: "RmMaintenance",
              budget: 100,
              actual: 80,
              actualColorCode: "#FFFFFF"
            },
            {
              expenseFixType: "OtherCost",
              target: 780,
              actual: 600,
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
  
export default getOcooLayer3;
  
