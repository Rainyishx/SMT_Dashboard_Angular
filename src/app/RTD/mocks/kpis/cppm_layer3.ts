
export const getCppmLayer3 = () => {
  // console.log("GET CPPM L3");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-03T15:23:22",
    GUID: "0C63DD2B-3D4D-44A5-B962-847A78913CE4",
    data: [
      {
        year: "2020",
        timeUnitValue: "26",
        productSegmentCPPMs: [
          {
            productSegment: "DST",
            target: "2800",
            actual: "1313"
          },
          {
            productSegment: "PSG",
            target: "1000",
            actual: "511"
          },
          {
            productSegment: "Steamer",
            target: "500",
            actual: "121"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "25",
        productSegmentCPPMs: [
          {
            productSegment: "DST",
            target: "2000",
            actual: "1782"
          },
          {
            productSegment: "PSG",
            target: "2000",
            actual: "1955"
          },
          {
            productSegment: "Steamer",
            target: "2000",
            actual: "1288"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "24",
        productSegmentCPPMs: [
          {
            productSegment: "DST",
            target: "2000",
            actual: "1153"
          },
          {
            productSegment: "PSG",
            target: "2000",
            actual: "1795"
          },
          {
            productSegment: "Steamer",
            target: "2000",
            actual: "1590"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "23",
        productSegmentCPPMs: [
          {
            productSegment: "DST",
            target: "2000",
            actual: "1498"
          },
          {
            productSegment: "PSG",
            target: "2000",
            actual: "1842"
          },
          {
            productSegment: "Steamer",
            target: "2000",
            actual: "1169"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "22",
        productSegmentCPPMs: [
          {
            productSegment: "DST",
            target: "2000",
            actual: "1203"
          },
          {
            productSegment: "PSG",
            target: "2000",
            actual: "1194"
          },
          {
            productSegment: "Steamer",
            target: "2000",
            actual: "1363"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "21",
        productSegmentCPPMs: [
          {
            productSegment: "DST",
            target: "2000",
            actual: "1082"
          },
          {
            productSegment: "PSG",
            target: "2000",
            actual: "1694"
          },
          {
            productSegment: "Steamer",
            target: "2000",
            actual: "1059"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "20",
        productSegmentCPPMs: [
          {
            productSegment: "DST",
            target: "2000",
            actual: "1379"
          },
          {
            productSegment: "PSG",
            target: "2000",
            actual: "1580"
          },
          {
            productSegment: "Steamer",
            target: "2000",
            actual: "1482"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "19",
        productSegmentCPPMs: [
          {
            productSegment: "DST",
            target: "2000",
            actual: "1208"
          },
          {
            productSegment: "PSG",
            target: "2000",
            actual: "1727"
          },
          {
            productSegment: "Steamer",
            target: "2000",
            actual: "1361"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "18",
        productSegmentCPPMs: [
          {
            productSegment: "DST",
            target: "2000",
            actual: "1164"
          },
          {
            productSegment: "PSG",
            target: "2000",
            actual: "1916"
          },
          {
            productSegment: "Steamer",
            target: "2000",
            actual: "1166"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "17",
        productSegmentCPPMs: [
          {
            productSegment: "DST",
            target: "2000",
            actual: "1215"
          },
          {
            productSegment: "PSG",
            target: "2000",
            actual: "1103"
          },
          {
            productSegment: "Steamer",
            target: "2000",
            actual: "1333"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "16",
        productSegmentCPPMs: [
          {
            productSegment: "DST",
            target: "2000",
            actual: "1677"
          },
          {
            productSegment: "PSG",
            target: "2000",
            actual: "1796"
          },
          {
            productSegment: "Steamer",
            target: "2000",
            actual: "1954"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "15",
        productSegmentCPPMs: [
          {
            productSegment: "DST",
            target: "2000",
            actual: "1287"
          },
          {
            productSegment: "PSG",
            target: "2000",
            actual: "1037"
          },
          {
            productSegment: "Steamer",
            target: "2000",
            actual: "1552"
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




