export const getInventoryLayer3 = () => {
  // console.log("GET INVENTORY L3");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-03T15:17:37",
    GUID: "00E090CD-DD89-43D1-991B-B728264A0BFE",
    data: [
      {
        year: "2020",
        timeUnitValue: "26",
        productSegmentInventorys: [
          {
            productSegment: "DST",
            target: "74000",
            actual: "67768"
          },
          {
            productSegment: "PSG",
            target: "74000",
            actual: "65444"
          },
          {
            productSegment: "Steamer",
            target: "74000",
            actual: "72704"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "25",
        productSegmentInventorys: [
          {
            productSegment: "DST",
            target: "74000",
            actual: "73360"
          },
          {
            productSegment: "PSG",
            target: "74000",
            actual: "70219"
          },
          {
            productSegment: "Steamer",
            target: "74000",
            actual: "69692"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "24",
        productSegmentInventorys: [
          {
            productSegment: "DST",
            target: "74000",
            actual: "70522"
          },
          {
            productSegment: "PSG",
            target: "74000",
            actual: "70391"
          },
          {
            productSegment: "Steamer",
            target: "74000",
            actual: "68690"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "23",
        productSegmentInventorys: [
          {
            productSegment: "DST",
            target: "74000",
            actual: "71663"
          },
          {
            productSegment: "PSG",
            target: "74000",
            actual: "70149"
          },
          {
            productSegment: "Steamer",
            target: "74000",
            actual: "68409"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "22",
        productSegmentInventorys: [
          {
            productSegment: "DST",
            target: "74000",
            actual: "67455"
          },
          {
            productSegment: "PSG",
            target: "74000",
            actual: "69808"
          },
          {
            productSegment: "Steamer",
            target: "74000",
            actual: "68732"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "21",
        productSegmentInventorys: [
          {
            productSegment: "DST",
            target: "74000",
            actual: "67863"
          },
          {
            productSegment: "PSG",
            target: "74000",
            actual: "68727"
          },
          {
            productSegment: "Steamer",
            target: "74000",
            actual: "66404"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "20",
        productSegmentInventorys: [
          {
            productSegment: "DST",
            target: "74000",
            actual: "67611"
          },
          {
            productSegment: "PSG",
            target: "74000",
            actual: "70143"
          },
          {
            productSegment: "Steamer",
            target: "74000",
            actual: "65716"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "19",
        productSegmentInventorys: [
          {
            productSegment: "DST",
            target: "74000",
            actual: "71553"
          },
          {
            productSegment: "PSG",
            target: "74000",
            actual: "67604"
          },
          {
            productSegment: "Steamer",
            target: "74000",
            actual: "69860"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "18",
        productSegmentInventorys: [
          {
            productSegment: "DST",
            target: "74000",
            actual: "68132"
          },
          {
            productSegment: "PSG",
            target: "74000",
            actual: "68944"
          },
          {
            productSegment: "Steamer",
            target: "74000",
            actual: "69658"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "17",
        productSegmentInventorys: [
          {
            productSegment: "DST",
            target: "74000",
            actual: "72006"
          },
          {
            productSegment: "PSG",
            target: "74000",
            actual: "72655"
          },
          {
            productSegment: "Steamer",
            target: "74000",
            actual: "65920"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "16",
        productSegmentInventorys: [
          {
            productSegment: "DST",
            target: "74000",
            actual: "69838"
          },
          {
            productSegment: "PSG",
            target: "14000",
            actual: "66787"
          },
          {
            productSegment: "Steamer",
            target: "24000",
            actual: "73004"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "15",
        productSegmentInventorys: [
          {
            productSegment: "DST",
            target: "72000",
            actual: "70991"
          },
          {
            productSegment: "PSG",
            target: "44000",
            actual: "73990"
          },
          {
            productSegment: "Steamer",
            target: "14000",
            actual: "73877"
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
