export const  getOutputLayer3 = () => {
  // console.log("GET OUTPUT L3");

  const response = {
    statusMessage: "Successful",
    statusCode: "200",
    timeStamp: "2020-07-03T15:15:29",
    GUID: "256BD131-CE70-4D80-8DC8-B795F7680EA6",
    data: [
      {
        year: "2020",
        timeUnitValue: "26",
        productSegmentOVTs: [
          {
            productSegment: "DST",
            target: "144105",
            actual: "133767",
          },
          {
            productSegment: "PSG",
            target: "122692",
            actual: "113901",
          },
          {
            productSegment: "Steamer",
            target: "118266",
            actual: "117959",
          },
        ],
      },
      {
        year: "2020",
        timeUnitValue: "25",
        productSegmentOVTs: [
          {
            productSegment: "DST",
            target: "114422",
            actual: "110197",
          },
          {
            productSegment: "PSG",
            target: "134277",
            actual: "121393",
          },
          {
            productSegment: "Steamer",
            target: "123093",
            actual: "106621",
          },
        ],
      },
      {
        year: "2020",
        timeUnitValue: "24",
        productSegmentOVTs: [
          {
            productSegment: "DST",
            target: "125670",
            actual: "114242",
          },
          {
            productSegment: "PSG",
            target: "175928",
            actual: "175338",
          },
          {
            productSegment: "Steamer",
            target: "128842",
            actual: "111098",
          },
        ],
      },
      {
        year: "2020",
        timeUnitValue: "23",
        productSegmentOVTs: [
          {
            productSegment: "DST",
            target: "172774",
            actual: "164734",
          },
          {
            productSegment: "PSG",
            target: "127503",
            actual: "113577",
          },
          {
            productSegment: "Steamer",
            target: "144674",
            actual: "134795",
          },
        ],
      },
      {
        year: "2020",
        timeUnitValue: "22",
        productSegmentOVTs: [
          {
            productSegment: "DST",
            target: "157411",
            actual: "146827",
          },
          {
            productSegment: "PSG",
            target: "156126",
            actual: "142503",
          },
          {
            productSegment: "Steamer",
            target: "127890",
            actual: "109788",
          },
        ],
      },
      {
        year: "2020",
        timeUnitValue: "21",
        productSegmentOVTs: [
          {
            productSegment: "DST",
            target: "107330",
            actual: "92958",
          },
          {
            productSegment: "PSG",
            target: "198475",
            actual: "194062",
          },
          {
            productSegment: "Steamer",
            target: "159189",
            actual: "148138",
          },
        ],
      },
      {
        year: "2020",
        timeUnitValue: "20",
        productSegmentOVTs: [
          {
            productSegment: "DST",
            target: "196386",
            actual: "180110",
          },
          {
            productSegment: "PSG",
            target: "106312",
            actual: "103413",
          },
          {
            productSegment: "Steamer",
            target: "169930",
            actual: "164175",
          },
        ],
      },
      {
        year: "2020",
        timeUnitValue: "19",
        productSegmentOVTs: [
          {
            productSegment: "DST",
            target: "178109",
            actual: "171887",
          },
          {
            productSegment: "PSG",
            target: "104407",
            actual: "87933",
          },
          {
            productSegment: "Steamer",
            target: "145826",
            actual: "138239",
          },
        ],
      },
      {
        year: "2020",
        timeUnitValue: "18",
        productSegmentOVTs: [
          {
            productSegment: "DST",
            target: "177546",
            actual: "167821",
          },
          {
            productSegment: "PSG",
            target: "160254",
            actual: "157338",
          },
          {
            productSegment: "Steamer",
            target: "191802",
            actual: "172244",
          },
        ],
      },
      {
        year: "2020",
        timeUnitValue: "17",
        productSegmentOVTs: [
          {
            productSegment: "DST",
            target: "198422",
            actual: "188228",
          },
          {
            productSegment: "PSG",
            target: "148203",
            actual: "143318",
          },
          {
            productSegment: "Steamer",
            target: "140248",
            actual: "130956",
          },
        ],
      },
      {
        year: "2020",
        timeUnitValue: "16",
        productSegmentOVTs: [
          {
            productSegment: "DST",
            target: "116524",
            actual: "115169",
          },
          {
            productSegment: "PSG",
            target: "115658",
            actual: "96582",
          },
          {
            productSegment: "Steamer",
            target: "107039",
            actual: "104388",
          },
        ],
      },
      {
        year: "2020",
        timeUnitValue: "15",
        productSegmentOVTs: [
          {
            productSegment: "DST",
            target: "186761",
            actual: "180666",
          },
          {
            productSegment: "PSG",
            target: "127894",
            actual: "117040",
          },
          {
            productSegment: "Steamer",
            target: "136831",
            actual: "117694",
          },
        ],
      },
    ],
  };

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: response.data });
    }, 100);
  });
};
