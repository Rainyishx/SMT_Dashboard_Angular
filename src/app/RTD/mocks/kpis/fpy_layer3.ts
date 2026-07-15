export const getFpyLayer3 = () => {
  // Assume "weekly" params
  // console.log("FPY L3");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-03T15:21:56",
    GUID: "08502514-5E21-48A4-95D7-97F586A2FF61",
    data: [
      {
        year: "2020",
        timeUnitValue: "26",
        productSegmentFPYs: [
          {
            productSegment: "DST",
            target: "50",
            actual: "97"
          },
          {
            productSegment: "PSG",
            target: "37",
            actual: "98"
          },
          {
            productSegment: "Steamer",
            target: "47",
            actual: "98"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "25",
        productSegmentFPYs: [
          {
            productSegment: "DST",
            target: "97",
            actual: "26"
          },
          {
            productSegment: "PSG",
            target: "67",
            actual: "96"
          },
          {
            productSegment: "Steamer",
            target: "57",
            actual: "97"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "24",
        productSegmentFPYs: [
          {
            productSegment: "DST",
            target: "97",
            actual: "100"
          },
          {
            productSegment: "PSG",
            target: "97",
            actual: "96"
          },
          {
            productSegment: "Steamer",
            target: "97",
            actual: "96"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "23",
        productSegmentFPYs: [
          {
            productSegment: "DST",
            target: "97",
            actual: "99"
          },
          {
            productSegment: "PSG",
            target: "97",
            actual: "96"
          },
          {
            productSegment: "Steamer",
            target: "97",
            actual: "98"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "22",
        productSegmentFPYs: [
          {
            productSegment: "DST",
            target: "97",
            actual: "97"
          },
          {
            productSegment: "PSG",
            target: "97",
            actual: "98"
          },
          {
            productSegment: "Steamer",
            target: "97",
            actual: "99"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "21",
        productSegmentFPYs: [
          {
            productSegment: "DST",
            target: "97",
            actual: "99"
          },
          {
            productSegment: "PSG",
            target: "97",
            actual: "100"
          },
          {
            productSegment: "Steamer",
            target: "97",
            actual: "97"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "20",
        productSegmentFPYs: [
          {
            productSegment: "DST",
            target: "97",
            actual: "98"
          },
          {
            productSegment: "PSG",
            target: "97",
            actual: "97"
          },
          {
            productSegment: "Steamer",
            target: "97",
            actual: "97"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "19",
        productSegmentFPYs: [
          {
            productSegment: "DST",
            target: "97",
            actual: "100"
          },
          {
            productSegment: "PSG",
            target: "97",
            actual: "96"
          },
          {
            productSegment: "Steamer",
            target: "97",
            actual: "97"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "18",
        productSegmentFPYs: [
          {
            productSegment: "DST",
            target: "17",
            actual: "16"
          },
          {
            productSegment: "PSG",
            target: "27",
            actual: "27"
          },
          {
            productSegment: "Steamer",
            target: "37",
            actual: "39"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "17",
        productSegmentFPYs: [
          {
            productSegment: "DST",
            target: "97",
            actual: "97"
          },
          {
            productSegment: "PSG",
            target: "97",
            actual: "96"
          },
          {
            productSegment: "Steamer",
            target: "97",
            actual: "96"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "16",
        productSegmentFPYs: [
          {
            productSegment: "DST",
            target: "97",
            actual: "97"
          },
          {
            productSegment: "PSG",
            target: "97",
            actual: "98"
          },
          {
            productSegment: "Steamer",
            target: "97",
            actual: "97"
          }
        ]
      },
      {
        year: "2020",
        timeUnitValue: "15",
        productSegmentFPYs: [
          {
            productSegment: "DST",
            target: "97",
            actual: "99"
          },
          {
            productSegment: "PSG",
            target: "97",
            actual: "99"
          },
          {
            productSegment: "Steamer",
            target: "97",
            actual: "96"
          }
        ]
      }
    ]
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 1000);
  });
};

